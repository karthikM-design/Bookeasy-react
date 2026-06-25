import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Hash password for admin
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const adminUser = await prisma.M_UserMaster.upsert({
    where: { EmpCode: "ADMIN" },
    update: {},
    create: {
      EmpCode: "ADMIN",
      EmpName: "Administrator",
      Password: hashedPassword,
      MobileNo: "9999999999",
      RoleId: 1, // assuming RoleId 1 is Admin
      PasswordDate: new Date(),
      ReportingTo: null,
      CompanyId: "COMP001",
      Region: 1,
      IsActive: 1,
      CreatedDate: new Date(),
      CreatedBy: "SYSTEM",
      ModifiedDate: null,
      ModifiedBy: null,
      TypeId: null,
      LocationCode: "LOC001",
      BuildingCode: "BLD001",
      IsCorporate: true,
      Extension: null,
      Office: "Head Office",
      CompanyCode: "COMP001",
      PlantCode: "PLT001",
      AirportCode: null,
      Email: "admin@example.com",
      IsApprove: true,
      MultiBooking: false,
      ISForgetPassword: false,
    },
  });

  console.log("Admin user seeded:", adminUser);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
