/*
  Warnings:

  - The values [PENDIENTE,CONFIRMADO] on the enum `TipoEstado` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "TipoEstado_new" AS ENUM ('LIBRE', 'ASIGNADO', 'CANCELADO', 'COMPLETADO');
ALTER TABLE "Turno" ALTER COLUMN "estado" TYPE "TipoEstado_new" USING ("estado"::text::"TipoEstado_new");
ALTER TYPE "TipoEstado" RENAME TO "TipoEstado_old";
ALTER TYPE "TipoEstado_new" RENAME TO "TipoEstado";
DROP TYPE "TipoEstado_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Turno" DROP CONSTRAINT "Turno_kinesiologoId_fkey";

-- DropForeignKey
ALTER TABLE "Turno" DROP CONSTRAINT "Turno_pacienteId_fkey";

-- AlterTable
ALTER TABLE "Paciente" ALTER COLUMN "obraSocial" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Turno" ALTER COLUMN "pacienteId" DROP NOT NULL,
ALTER COLUMN "kinesiologoId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Turno" ADD CONSTRAINT "Turno_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "Paciente"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turno" ADD CONSTRAINT "Turno_kinesiologoId_fkey" FOREIGN KEY ("kinesiologoId") REFERENCES "Kinesiologo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
