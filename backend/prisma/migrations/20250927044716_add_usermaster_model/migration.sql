/*
  Warnings:

  - A unique constraint covering the columns `[EmpCode]` on the table `M_UserMaster` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "M_UserMaster_EmpCode_key" ON "public"."M_UserMaster"("EmpCode");
