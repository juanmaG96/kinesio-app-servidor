-- CreateEnum
CREATE TYPE "TipoEstado" AS ENUM ('PENDIENTE', 'CONFIRMADO', 'CANCELADO', 'COMPLETADO');

-- CreateTable
CREATE TABLE "Kinesiologo" (
    "id" SERIAL NOT NULL,
    "dni" BIGINT NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "mail" TEXT NOT NULL,
    "contraseña" TEXT NOT NULL,

    CONSTRAINT "Kinesiologo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UAdmin" (
    "id" SERIAL NOT NULL,
    "kinesiologoId" INTEGER NOT NULL,
    "esAdmin" BOOLEAN NOT NULL,

    CONSTRAINT "UAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Paciente" (
    "id" SERIAL NOT NULL,
    "dni" BIGINT NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "celular" BIGINT NOT NULL,
    "obraSocial" TEXT NOT NULL,

    CONSTRAINT "Paciente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Turno" (
    "id" SERIAL NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "horaInicio" TIMESTAMP(3) NOT NULL,
    "horaFin" TIMESTAMP(3) NOT NULL,
    "estado" "TipoEstado" NOT NULL,
    "pacienteId" INTEGER NOT NULL,
    "kinesiologoId" INTEGER NOT NULL,

    CONSTRAINT "Turno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistorialAtencion" (
    "id" BIGSERIAL NOT NULL,
    "descripcion" TEXT NOT NULL,
    "tratamiento" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "pacienteId" INTEGER NOT NULL,

    CONSTRAINT "HistorialAtencion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Kinesiologo_dni_key" ON "Kinesiologo"("dni");

-- CreateIndex
CREATE UNIQUE INDEX "Kinesiologo_mail_key" ON "Kinesiologo"("mail");

-- CreateIndex
CREATE UNIQUE INDEX "UAdmin_kinesiologoId_key" ON "UAdmin"("kinesiologoId");

-- CreateIndex
CREATE UNIQUE INDEX "Paciente_dni_key" ON "Paciente"("dni");

-- AddForeignKey
ALTER TABLE "UAdmin" ADD CONSTRAINT "UAdmin_kinesiologoId_fkey" FOREIGN KEY ("kinesiologoId") REFERENCES "Kinesiologo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turno" ADD CONSTRAINT "Turno_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "Paciente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turno" ADD CONSTRAINT "Turno_kinesiologoId_fkey" FOREIGN KEY ("kinesiologoId") REFERENCES "Kinesiologo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistorialAtencion" ADD CONSTRAINT "HistorialAtencion_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "Paciente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
