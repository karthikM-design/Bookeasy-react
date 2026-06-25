/*
  Warnings:

  - A unique constraint covering the columns `[CompanyCode]` on the table `M_CompanyMaster` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[PlantCode]` on the table `M_PlantMaster` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "M_CompanyMaster_CompanyCode_key" ON "public"."M_CompanyMaster"("CompanyCode");

-- CreateIndex
CREATE UNIQUE INDEX "M_PlantMaster_PlantCode_key" ON "public"."M_PlantMaster"("PlantCode");

-- AddForeignKey
ALTER TABLE "public"."M_PlantMaster" ADD CONSTRAINT "M_PlantMaster_CompanyCode_fkey" FOREIGN KEY ("CompanyCode") REFERENCES "public"."M_CompanyMaster"("CompanyCode") ON DELETE RESTRICT ON UPDATE CASCADE;
