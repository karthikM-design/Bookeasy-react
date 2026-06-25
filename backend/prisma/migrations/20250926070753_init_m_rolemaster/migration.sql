/*
  Warnings:

  - You are about to drop the `RoleMaster` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."RoleMaster";

-- CreateTable
CREATE TABLE "public"."M_RoleMaster" (
    "RoleId" SERIAL NOT NULL,
    "RoleCode" VARCHAR(50) NOT NULL,
    "RoleName" VARCHAR(200) NOT NULL,
    "IsActive" INTEGER NOT NULL,
    "CreatedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(10) NOT NULL,
    "ModifiedDate" TIMESTAMP(3),
    "ModifiedBy" VARCHAR(10),

    CONSTRAINT "M_RoleMaster_pkey" PRIMARY KEY ("RoleId")
);
