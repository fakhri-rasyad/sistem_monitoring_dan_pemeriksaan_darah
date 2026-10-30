"use client";

import { useEffect, useState } from "react";
import {
  Controller,
  useFieldArray,
  useFormContext,
  UseFormReturn,
} from "react-hook-form";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import { Microscope, Trash2 } from "lucide-react";
import { ParameterResponse } from "../types/api";
import { AddPPDH, getPPDH } from "@/services/ppdh";
import { PemeriksaanFormValues } from "../schema/pemeriksaan_form_schema";
import { KunjunganFormValue } from "../schema/kunjungan_form_schema";
import { SectionCard } from "@/components/shared/section_card";
import { KunjunganUpdateValue } from "../schema/kunjungan_update_schema";
import { formatLabValue } from "../utils/lab_value_formatter";
import { toast } from "sonner";
import { AddItemsDialog } from "./add_items_dialog";

// interface Props {
//   form: UseFormReturn<KunjunganFormValue>;
// }

export default function DataLabSection() {
  // { form }: Props
  const form = useFormContext<
    KunjunganFormValue | KunjunganUpdateValue | PemeriksaanFormValues
  >();

  const { control } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "data_labs",
  });

  const [parameters, setParameters] = useState<ParameterResponse[]>([]);

  const [selectedParameter, setSelectedParameter] = useState<string | null>(
    null,
  );
  const [nilai, setNilai] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await getPPDH();
      setParameters(res);
    }

    load();
  }, []);

  function handleAdd() {
    if (!selectedParameter) {
      toast.error("Parameter perlu dipilih terlebih dahulu");
      return;
    }

    append({
      parameter_public_id: selectedParameter,
      nilai: Number(nilai),
    });

    setSelectedParameter(null);
    setNilai("");
  }

  function handleParameterSuccess(data: ParameterResponse) {
    setParameters((current) => {
      const exists = current.some((item) => item.public_id === data.public_id);

      return exists ? current : [...current, data];
    });

    setSelectedParameter(data.public_id);
  }

  return (
    <SectionCard
      id="data_laboratorium"
      title="Data Laboratorium"
      description="Tambahkan hasil pemeriksaan laboratorium pasien"
      icon={Microscope}
      action={
        <Button
          className={"w-auto"}
          type="button"
          variant="outline"
          onClick={() => setDialogOpen(true)}
        >
          <p className="hidden md:block">Tambah baru</p>
          <p className="block md:hidden">+</p>
        </Button>
      }
    >
      <div className="grid grid-cols-[2fr_1fr_auto] gap-3">
        <Select value={selectedParameter} onValueChange={setSelectedParameter}>
          <SelectTrigger className={"w-full"}>
            <SelectValue placeholder="Pilih Parameter">
              {
                parameters.find((item) => item.public_id == selectedParameter)
                  ?.nama
              }
            </SelectValue>
          </SelectTrigger>

          <SelectContent>
            {parameters.map((item) => (
              <SelectItem key={item.public_id} value={item.public_id}>
                {item.nama} - ({item.satuan})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          type="number"
          placeholder="Nilai"
          value={nilai}
          onChange={(e) => setNilai(e.target.value)}
        />

        <Button type="button" onClick={handleAdd}>
          Tambah
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Parameter</TableHead>
            <TableHead>Nilai</TableHead>
            <TableHead className="w-16"></TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {fields.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center text-muted-foreground"
              >
                Belum ada data laboratorium.
              </TableCell>
            </TableRow>
          )}

          {fields.map((field, index) => {
            const parameter = parameters.find(
              (p) => p.public_id === field.parameter_public_id,
            );

            return (
              <TableRow key={field.id}>
                <TableCell>{parameter?.nama ?? "-"}</TableCell>

                <TableCell>{`${formatLabValue(field.nilai)}  ${parameter?.satuan}`}</TableCell>

                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <AddItemsDialog
        nama_data="parameter pemeriksaan darah"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        addEndpoint={AddPPDH}
        onSuccess={handleParameterSuccess}
      />
    </SectionCard>
    // <Card>
    //   <CardHeader>
    //     <CardTitle>Data Laboratorium</CardTitle>
    //     <CardDescription>
    //       Tambahkan hasil pemeriksaan laboratorium pasien.
    //     </CardDescription>
    //   </CardHeader>

    //   <CardContent className="space-y-6">
    //     {/* Input */}
    //     <div className="grid grid-cols-[2fr_1fr_auto] gap-3">
    //       <Select
    //         value={selectedParameter}
    //         onValueChange={setSelectedParameter}
    //       >
    //         <SelectTrigger>
    //           <SelectValue placeholder="Pilih Parameter">
    //             {
    //               parameters.find((item) => item.public_id == selectedParameter)
    //                 ?.nama
    //             }
    //           </SelectValue>
    //         </SelectTrigger>

    //         <SelectContent>
    //           {parameters.map((item) => (
    //             <SelectItem key={item.public_id} value={item.public_id}>
    //               {item.nama} - ({item.satuan})
    //             </SelectItem>
    //           ))}
    //         </SelectContent>
    //       </Select>

    //       <Input
    //         type="number"
    //         placeholder="Nilai"
    //         value={nilai}
    //         onChange={(e) => setNilai(e.target.value)}
    //       />

    //       <Button type="button" onClick={handleAdd}>
    //         Tambah
    //       </Button>
    //     </div>

    //     {/* Table */}
    //     <Table>
    //       <TableHeader>
    //         <TableRow>
    //           <TableHead>Parameter</TableHead>
    //           <TableHead>Nilai</TableHead>
    //           <TableHead className="w-16"></TableHead>
    //         </TableRow>
    //       </TableHeader>

    //       <TableBody>
    //         {fields.length === 0 && (
    //           <TableRow>
    //             <TableCell
    //               colSpan={3}
    //               className="text-center text-muted-foreground"
    //             >
    //               Belum ada data laboratorium.
    //             </TableCell>
    //           </TableRow>
    //         )}

    //         {fields.map((field, index) => {
    //           const parameter = parameters.find(
    //             (p) => p.public_id === field.parameter_public_id,
    //           );

    //           return (
    //             <TableRow key={field.id}>
    //               <TableCell>{parameter?.nama ?? "-"}</TableCell>

    //               <TableCell>{field.nilai}</TableCell>

    //               <TableCell>
    //                 <Button
    //                   type="button"
    //                   variant="ghost"
    //                   size="icon"
    //                   onClick={() => remove(index)}
    //                 >
    //                   <Trash2 className="h-4 w-4" />
    //                 </Button>
    //               </TableCell>
    //             </TableRow>
    //           );
    //         })}
    //       </TableBody>
    //     </Table>
    //   </CardContent>
    // </Card>
  );
}
