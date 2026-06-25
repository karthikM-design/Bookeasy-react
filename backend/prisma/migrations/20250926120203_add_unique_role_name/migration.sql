/*
  Warnings:

  - A unique constraint covering the columns `[RoleName]` on the table `M_RoleMaster` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "M_RoleMaster_RoleName_key" ON "public"."M_RoleMaster"("RoleName");
