import type { Department, Employee } from "@/lib/types";

/**
 * Seeded roster for Meridian Property Group — 70 employees.
 * Department sizes: Maintenance 18, Operations 15, Warehouse 12, Sales 8,
 * Accounting 6, HR 4, IT 4, Executive 3.
 * 52 hourly + 18 salaried. Timesheets are tracked for all hourly employees
 * plus Jake Thompson (salaried non-exempt) = 53 timesheets.
 */

function mk(
  id: string,
  firstName: string,
  lastName: string,
  title: string,
  department: Department,
  type: "Hourly" | "Salaried",
  pay: number, // hourly rate or annual salary
  startDate: string,
  managerId?: string,
  vacation = 10,
  sick = 5,
  status: "Active" | "Onboarding" = "Active"
): Employee {
  return {
    id,
    firstName,
    lastName,
    email: `${firstName.toLowerCase().replace(/[^a-z]/g, "")}.${lastName.toLowerCase().replace(/[^a-z]/g, "")}@meridianpg.com`,
    title,
    department,
    type,
    ...(type === "Hourly" ? { payRate: pay } : { salary: pay }),
    startDate,
    managerId,
    status,
    ptoBalance: { vacation, sick },
    paymentMethod: "Direct deposit",
  };
}

export const employees: Employee[] = [
  // ---- Key profiles from the spec ----
  mk("emp_001", "Sarah", "Martinez", "Warehouse Associate", "Warehouse", "Hourly", 22.5, "2024-03-15", "emp_010", 8, 5),
  mk("emp_002", "Jake", "Thompson", "Account Executive", "Sales", "Salaried", 75000, "2023-01-10", "emp_011", 12, 5),
  mk("emp_003", "Jane", "Doe", "Operations Manager", "Operations", "Salaried", 82000, "2022-06-01", "emp_020", 12, 5),
  mk("emp_004", "Mike", "Chen", "Operations Associate", "Operations", "Hourly", 24.0, "2024-09-01", "emp_003", 8, 5),
  mk("emp_005", "Tom", "Henderson", "Maintenance Technician", "Maintenance", "Hourly", 28.0, "2021-11-01", "emp_012", 15, 5),

  // ---- Named supporting cast ----
  mk("emp_006", "Li", "Wang", "Warehouse Associate", "Warehouse", "Hourly", 21.75, "2023-08-14", "emp_010", 9, 5),
  mk("emp_007", "Maria", "Santos", "Forklift Operator", "Warehouse", "Hourly", 23.25, "2023-07-12", "emp_010", 11, 5),
  mk("emp_008", "David", "Park", "Shipping & Receiving Lead", "Warehouse", "Hourly", 25.0, "2022-04-18", "emp_010", 13, 5),
  mk("emp_009", "Ryan", "O'Brien", "Maintenance Technician", "Maintenance", "Hourly", 26.5, "2023-02-27", "emp_012", 10, 5),
  mk("emp_010", "Denise", "Coleman", "Warehouse Manager", "Warehouse", "Salaried", 68000, "2020-09-08", "emp_020", 14, 5),
  mk("emp_011", "Robert", "Hayes", "Sales Director", "Sales", "Salaried", 105000, "2021-03-01", "emp_019", 15, 5),
  mk("emp_012", "Frank", "Delgado", "Maintenance Supervisor", "Maintenance", "Hourly", 32.0, "2019-06-24", "emp_020", 16, 5),
  mk("emp_013", "Mark", "Robinson", "Staff Accountant", "Accounting", "Salaried", 64000, "2023-05-15", "emp_021", 10, 5),
  mk("emp_014", "Alex", "Kim", "Operations Associate", "Operations", "Hourly", 23.5, "2022-10-03", "emp_003", 18, 5),
  mk("emp_015", "Chris", "Brown", "Account Manager", "Sales", "Salaried", 68000, "2023-09-18", "emp_011", 10, 5),
  mk("emp_016", "Emily", "Rodriguez", "HR Coordinator", "HR", "Hourly", 26.0, "2023-02-06", "emp_022", 12, 5),
  mk("emp_017", "Lisa", "Park", "AP Specialist", "Accounting", "Hourly", 27.0, "2022-08-22", "emp_021", 9, 5),
  mk("emp_018", "Taylor", "Wright", "HR Generalist", "HR", "Salaried", 58000, "2026-07-14", "emp_022", 10, 5, "Onboarding"),
  mk("emp_019", "Andrew", "Bosway", "Chief Executive Officer", "Executive", "Salaried", 185000, "2018-01-15", undefined, 20, 5),
  mk("emp_020", "Patricia", "Vaughn", "Chief Operating Officer", "Executive", "Salaried", 165000, "2018-06-04", "emp_019", 20, 5),
  mk("emp_021", "Marcus", "Webb", "Chief Financial Officer", "Executive", "Salaried", 160000, "2019-02-11", "emp_019", 20, 5),
  mk("emp_022", "Gloria", "Sandoval", "HR Manager", "HR", "Salaried", 78000, "2021-01-19", "emp_020", 14, 5),
  mk("emp_023", "Sarah", "Mitchell", "Operations Coordinator", "Operations", "Hourly", 24.75, "2023-04-10", "emp_003", 7, 5),
  mk("emp_024", "Dana", "Foster", "Operations Associate", "Operations", "Hourly", 23.0, "2024-01-08", "emp_003", 6, 5),
  mk("emp_025", "Omar", "Haddad", "Maintenance Technician", "Maintenance", "Hourly", 27.25, "2022-11-14", "emp_012", 11, 5),

  // ---- Operations (10 more; 15 total) ----
  mk("emp_026", "Carlos", "Gomez", "Operations Associate", "Operations", "Hourly", 22.75, "2024-05-20", "emp_003", 8, 5),
  mk("emp_027", "Priya", "Patel", "Operations Coordinator", "Operations", "Hourly", 25.5, "2022-03-07", "emp_003", 12, 5),
  mk("emp_028", "Kevin", "Nguyen", "Operations Associate", "Operations", "Hourly", 23.25, "2023-11-27", "emp_003", 9, 5),
  mk("emp_029", "Rachel", "Adams", "Property Coordinator", "Operations", "Hourly", 24.25, "2023-06-12", "emp_003", 10, 5),
  mk("emp_030", "James", "Whitfield", "Operations Lead", "Operations", "Salaried", 62000, "2021-08-30", "emp_003", 13, 5),
  mk("emp_031", "Nicole", "Bauer", "Operations Associate", "Operations", "Hourly", 22.5, "2025-02-17", "emp_030", 6, 5),
  mk("emp_032", "Devin", "Marsh", "Operations Associate", "Operations", "Hourly", 23.0, "2024-10-06", "emp_030", 7, 5),
  mk("emp_033", "Angela", "Cruz", "Resident Services Rep", "Operations", "Hourly", 21.5, "2024-07-15", "emp_030", 8, 5),
  mk("emp_034", "Peter", "Kowalski", "Operations Associate", "Operations", "Hourly", 24.0, "2022-12-05", "emp_030", 11, 5),
  mk("emp_035", "Simone", "Carter", "Property Coordinator", "Operations", "Hourly", 25.0, "2023-03-20", "emp_030", 10, 5),

  // ---- Warehouse (7 more; 12 total) ----
  mk("emp_036", "Hector", "Ramirez", "Warehouse Associate", "Warehouse", "Hourly", 21.5, "2024-02-12", "emp_010", 7, 5),
  mk("emp_037", "Tina", "Okafor", "Warehouse Associate", "Warehouse", "Hourly", 22.0, "2023-10-09", "emp_010", 9, 5),
  mk("emp_038", "Brandon", "Lee", "Inventory Specialist", "Warehouse", "Hourly", 23.75, "2022-06-27", "emp_010", 12, 5),
  mk("emp_039", "Wesley", "Grant", "Warehouse Associate", "Warehouse", "Hourly", 21.25, "2025-01-13", "emp_010", 6, 5),
  mk("emp_040", "Paula", "Jimenez", "Warehouse Associate", "Warehouse", "Hourly", 22.25, "2023-12-04", "emp_010", 8, 5),
  mk("emp_041", "Scott", "Beckett", "Forklift Operator", "Warehouse", "Hourly", 23.5, "2022-09-19", "emp_010", 11, 5),
  mk("emp_042", "Imani", "Walker", "Warehouse Associate", "Warehouse", "Hourly", 21.75, "2024-08-26", "emp_010", 7, 5),

  // ---- Maintenance (14 more; 18 total) ----
  mk("emp_043", "Victor", "Salinas", "Maintenance Technician", "Maintenance", "Hourly", 27.5, "2021-05-10", "emp_012", 14, 5),
  mk("emp_044", "Doug", "Pearson", "HVAC Technician", "Maintenance", "Hourly", 30.5, "2020-10-05", "emp_012", 15, 5),
  mk("emp_045", "Kyle", "Bennett", "Maintenance Technician", "Maintenance", "Hourly", 25.75, "2023-08-21", "emp_012", 9, 5),
  mk("emp_046", "Rosa", "Delacruz", "Maintenance Technician", "Maintenance", "Hourly", 26.0, "2022-07-11", "emp_012", 12, 5),
  mk("emp_047", "Nathan", "Fields", "Plumbing Specialist", "Maintenance", "Hourly", 29.75, "2021-09-13", "emp_012", 13, 5),
  mk("emp_048", "Gary", "Holt", "Maintenance Technician", "Maintenance", "Hourly", 26.25, "2022-05-02", "emp_012", 12, 5),
  mk("emp_049", "Jerome", "Watts", "Groundskeeper", "Maintenance", "Hourly", 22.0, "2023-04-17", "emp_012", 9, 5),
  mk("emp_050", "Felipe", "Ortega", "Maintenance Technician", "Maintenance", "Hourly", 25.5, "2024-03-25", "emp_012", 8, 5),
  mk("emp_051", "Stan", "Kubiak", "Electrical Technician", "Maintenance", "Hourly", 31.0, "2020-08-17", "emp_012", 16, 5),
  mk("emp_052", "Alicia", "Monroe", "Maintenance Dispatcher", "Maintenance", "Hourly", 23.5, "2023-01-30", "emp_012", 10, 5),
  mk("emp_053", "Terrence", "Boyd", "Maintenance Technician", "Maintenance", "Hourly", 26.75, "2022-02-14", "emp_012", 12, 5),
  mk("emp_054", "Hugo", "Reyes", "Groundskeeper", "Maintenance", "Hourly", 21.75, "2024-06-10", "emp_012", 7, 5),
  mk("emp_055", "Bill", "Sherwood", "HVAC Technician", "Maintenance", "Hourly", 30.0, "2021-04-05", "emp_012", 14, 5),
  mk("emp_056", "Marcy", "Tillman", "Maintenance Technician", "Maintenance", "Hourly", 25.25, "2024-11-03", "emp_012", 6, 5),

  // ---- Sales (5 more; 8 total) ----
  mk("emp_057", "Vanessa", "Ford", "Account Executive", "Sales", "Salaried", 72000, "2022-01-24", "emp_011", 13, 5),
  mk("emp_058", "Trent", "Aldridge", "Account Executive", "Sales", "Salaried", 70000, "2023-06-05", "emp_011", 10, 5),
  mk("emp_059", "Monica", "Silva", "Leasing Consultant", "Sales", "Hourly", 21.0, "2024-04-15", "emp_011", 7, 5),
  mk("emp_060", "Jordan", "Blake", "Leasing Consultant", "Sales", "Hourly", 20.5, "2024-09-23", "emp_011", 6, 5),
  mk("emp_061", "Stephanie", "Yoder", "Sales Operations Analyst", "Sales", "Salaried", 61000, "2022-11-07", "emp_011", 11, 5),

  // ---- Accounting (4 more; 6 total) ----
  mk("emp_062", "Helen", "Zhao", "Controller", "Accounting", "Salaried", 98000, "2020-03-02", "emp_021", 16, 5),
  mk("emp_063", "Raj", "Mehta", "AR Specialist", "Accounting", "Hourly", 26.5, "2023-07-31", "emp_062", 9, 5),
  mk("emp_064", "Cindy", "Lawson", "Payroll Specialist", "Accounting", "Hourly", 28.5, "2021-12-06", "emp_062", 13, 5),
  mk("emp_065", "Aaron", "Fitzgerald", "Staff Accountant", "Accounting", "Hourly", 27.75, "2024-01-22", "emp_062", 8, 5),

  // ---- HR (already 3 named; 1 more; 4 total) ----
  mk("emp_066", "Bianca", "Trujillo", "Benefits Administrator", "HR", "Hourly", 25.5, "2022-04-25", "emp_022", 11, 5),

  // ---- IT (4 total) ----
  mk("emp_067", "Sam", "Iverson", "IT Manager", "IT", "Salaried", 92000, "2021-02-08", "emp_020", 14, 5),
  mk("emp_068", "Derek", "Chu", "Systems Administrator", "IT", "Salaried", 74000, "2022-08-01", "emp_067", 12, 5),
  mk("emp_069", "Katie", "Malone", "IT Support Technician", "IT", "Hourly", 26.0, "2023-09-11", "emp_067", 9, 5),
  mk("emp_070", "Ben", "Rowe", "IT Support Technician", "IT", "Hourly", 24.5, "2024-12-09", "emp_067", 6, 5),
];

export const employeeById = new Map(employees.map((e) => [e.id, e]));

export function getEmployee(id: string): Employee {
  const e = employeeById.get(id);
  if (!e) throw new Error(`Unknown employee: ${id}`);
  return e;
}

export const departments: Department[] = [
  "Operations",
  "Sales",
  "Maintenance",
  "Warehouse",
  "Accounting",
  "HR",
  "Executive",
  "IT",
];

export const headcountByDepartment = departments.map((d) => ({
  department: d,
  count: employees.filter((e) => e.department === d).length,
}));

export const company = {
  name: "Meridian Property Group",
  legalName: "Meridian Property Group LLC",
  ein: "35-2841907",
  address: "8250 Haverstick Rd, Suite 200, Indianapolis, IN 46240",
  industry: "Property Management",
  paySchedule: "Bi-weekly",
  workweek: "Monday – Friday",
  overtimeThreshold: 40,
  overtimeRate: 1.5,
};

/** The signed-in user for the demo session. */
export const currentUser = getEmployee("emp_019"); // Andrew Bosway
