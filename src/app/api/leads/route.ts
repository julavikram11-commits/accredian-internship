// ============================================================
// app/api/leads/route.ts — Next.js API route for lead capture
// Stores submissions to a JSON file (mock DB) and returns JSON
// ============================================================
import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Interface for the lead data stored
interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  employees: string;
  message: string;
  submittedAt: string;
  ipAddress?: string;
}

// Path to the JSON "database" file — lives in the project root
const DB_PATH = path.join(process.cwd(), "data", "leads.json");

// Ensure the data directory and JSON file exist
async function ensureDbFile(): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    // File doesn't exist, create with empty array
    await fs.writeFile(DB_PATH, JSON.stringify([], null, 2), "utf-8");
  }
}

// Read existing leads from JSON file
async function readLeads(): Promise<Lead[]> {
  await ensureDbFile();
  const raw = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as Lead[];
}

// Write leads array back to JSON file
async function writeLeads(leads: Lead[]): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(leads, null, 2), "utf-8");
}

// Server-side validation
function validateLead(
  body: Partial<Lead>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!body.name?.trim()) errors.push("Name is required");
  if (!body.email?.trim()) errors.push("Email is required");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    errors.push("Invalid email address");
  if (!body.company?.trim()) errors.push("Company is required");
  if (!body.phone?.trim()) errors.push("Phone is required");
  if (!body.employees) errors.push("Team size is required");

  return { valid: errors.length === 0, errors };
}

// POST /api/leads — Accept a new lead submission
export async function POST(request: NextRequest) {
  try {
    const body: Partial<Lead> = await request.json();

    // Validate inputs server-side
    const { valid, errors } = validateLead(body);
    if (!valid) {
      return NextResponse.json(
        { success: false, message: errors.join(". ") },
        { status: 400 }
      );
    }

    // Create new lead record
    const newLead: Lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      company: body.company!.trim(),
      phone: body.phone!.trim(),
      employees: body.employees!,
      message: body.message?.trim() ?? "",
      submittedAt: new Date().toISOString(),
    };

    // Read, append, write
    const leads = await readLeads();
    leads.push(newLead);
    await writeLeads(leads);

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Our enterprise team will contact you within 24 hours to schedule your personalized demo.",
        id: newLead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/leads] Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

// GET /api/leads — Return all stored leads (dev/admin use)
export async function GET() {
  try {
    const leads = await readLeads();
    return NextResponse.json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error("[GET /api/leads] Error:", error);
    return NextResponse.json(
      { success: false, message: "Could not read leads." },
      { status: 500 }
    );
  }
}
