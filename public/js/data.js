// ============================================
// MOCK DATA - Employee and Payroll Records
// ============================================

const mockEmployees = [
  {
    employee_no: "22-06554",
    name: "Shaira Dadap",
    position: "Production Worker",
    department: "Assembly Line A",
    profile_picture: null,
    hire_date: "2022-03-15",
  },
  {
    employee_no: "21-02908",
    name: "Randel Umali",
    position: "Quality Inspector",
    department: "Quality Control",
    profile_picture: null,
    hire_date: "2021-06-20",
  },
  {
    employee_no: "22-07026",
    name: "Amiel Oliveros",
    position: "Machine Operator",
    department: "Production",
    profile_picture: null,
    hire_date: "2022-01-10",
  },
  {
    employee_no: "22-07151",
    name: "Princess Capulong",
    position: "Administrative Staff",
    department: "Human Resources",
    profile_picture: null,
    hire_date: "2022-04-15",
  },
  {
    employee_no: "22-08512",
    name: "Bhea Bernadette Coronado",
    position: "Accounting Clerk",
    department: "Finance",
    profile_picture: null,
    hire_date: "2022-08-01",
  },
  {
    employee_no: "19-04205",
    name: "Queen Leane Anenias",
    position: "Senior Supervisor",
    department: "Operations",
    profile_picture: null,
    hire_date: "2019-05-20",
  },
]

// Mock Users Database (for authentication)
const mockUsers = [
  { employee_no: "22-06554", password: "password123" },
  { employee_no: "21-02908", password: "password123" },
  { employee_no: "22-07026", password: "password123" },
  { employee_no: "22-07151", password: "password123" },
  { employee_no: "22-08512", password: "password123" },
  { employee_no: "19-04205", password: "password123" },
]

// Mock Payroll Records
const mockPayrollRecords = [
  // Employee 22-06554 - Shaira Dadap
  {
    id: 1,
    employee_no: "22-06554",
    employee_name: "Shaira Dadap",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 3500,
    overtime_pay: 450,
    allowances: 300,
    sss: 157.5,
    philhealth: 87.5,
    pagibig: 100,
    gross_pay: 4250,
    total_deductions: 345,
    net_salary: 3905,
    days_worked: 5,
    working_hours: 45,
    created_at: "2025-05-25",
  },
  {
    id: 2,
    employee_no: "22-06554",
    employee_name: "Shaira Dadap",
    week_period: "2025-05-12 to 2025-05-18",
    basic_salary: 3500,
    overtime_pay: 300,
    allowances: 300,
    sss: 157.5,
    philhealth: 87.5,
    pagibig: 100,
    gross_pay: 4100,
    total_deductions: 345,
    net_salary: 3755,
    days_worked: 5,
    working_hours: 42,
    created_at: "2025-05-18",
  },
  // Employee 21-02908 - Randel Umali
  {
    id: 3,
    employee_no: "21-02908",
    employee_name: "Randel Umali",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 4000,
    overtime_pay: 500,
    allowances: 400,
    sss: 180,
    philhealth: 100,
    pagibig: 100,
    gross_pay: 4900,
    total_deductions: 380,
    net_salary: 4520,
    days_worked: 5,
    working_hours: 46,
    created_at: "2025-05-25",
  },
  // Employee 22-07026 - Amiel Oliveros
  {
    id: 4,
    employee_no: "22-07026",
    employee_name: "Amiel Oliveros",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 3800,
    overtime_pay: 380,
    allowances: 350,
    sss: 171,
    philhealth: 95,
    pagibig: 100,
    gross_pay: 4530,
    total_deductions: 366,
    net_salary: 4164,
    days_worked: 5,
    working_hours: 44,
    created_at: "2025-05-25",
  },
  // Employee 22-07151 - Princess Capulong
  {
    id: 5,
    employee_no: "22-07151",
    employee_name: "Princess Capulong",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 3600,
    overtime_pay: 200,
    allowances: 300,
    sss: 162,
    philhealth: 90,
    pagibig: 100,
    gross_pay: 4100,
    total_deductions: 352,
    net_salary: 3748,
    days_worked: 5,
    working_hours: 42,
    created_at: "2025-05-25",
  },
  // Employee 22-08512 - Bhea Bernadette Coronado
  {
    id: 6,
    employee_no: "22-08512",
    employee_name: "Bhea Bernadette Coronado",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 3700,
    overtime_pay: 350,
    allowances: 320,
    sss: 166.5,
    philhealth: 92.5,
    pagibig: 100,
    gross_pay: 4370,
    total_deductions: 359,
    net_salary: 4011,
    days_worked: 5,
    working_hours: 43,
    created_at: "2025-05-25",
  },
  // Employee 19-04205 - Queen Leane Anenias
  {
    id: 7,
    employee_no: "19-04205",
    employee_name: "Queen Leane Anenias",
    week_period: "2025-05-19 to 2025-05-25",
    basic_salary: 5000,
    overtime_pay: 600,
    allowances: 500,
    sss: 225,
    philhealth: 125,
    pagibig: 100,
    gross_pay: 6100,
    total_deductions: 450,
    net_salary: 5650,
    days_worked: 5,
    working_hours: 48,
    created_at: "2025-05-25",
  },
]

// ============================================
// DATA ACCESS FUNCTIONS
// ============================================

function getEmployeeData(employeeNo) {
  return mockEmployees.find((emp) => emp.employee_no === employeeNo) || null
}

function getLatestPayroll(employeeNo) {
  const records = mockPayrollRecords
    .filter((record) => record.employee_no === employeeNo)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
  return records.length > 0 ? records[0] : null
}

function getPayrollHistory(employeeNo) {
  return mockPayrollRecords
    .filter((record) => record.employee_no === employeeNo)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
}

function getBenefitHistory(employeeNo, benefitType) {
  const payrollRecords = getPayrollHistory(employeeNo)
  return payrollRecords.map((record) => {
    let amount = 0
    switch (benefitType) {
      case "sss":
        amount = record.sss
        break
      case "philhealth":
        amount = record.philhealth
        break
      case "pagibig":
        amount = record.pagibig
        break
    }
    return {
      date: record.created_at,
      amount: amount,
      status: "Paid",
      week_period: record.week_period,
    }
  })
}

function formatCurrency(amount) {
  return (
    "₱" +
    Number.parseFloat(amount).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  )
}

function getNotifications(employeeNo) {
  const payrollRecords = getPayrollHistory(employeeNo).slice(0, 5)
  return payrollRecords.map((record) => ({
    message: `Your payslip for ${record.week_period} is now available for download.`,
    time: new Date(record.created_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    type: "info",
    unread: true,
  }))
}
