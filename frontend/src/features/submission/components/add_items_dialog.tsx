"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { ApiResponse } from "@/services/response";
import { useState } from "react";
import { toast } from "sonner";

interface AddItemsDialogProps {
  nama_data: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (data: any) => void;
  addEndpoint: (nama: string, satuan: string) => Promise<ApiResponse<any>>;
}

export function AddItemsDialog({
  nama_data,
  open,
  onOpenChange,
  onSuccess,
  addEndpoint,
}: AddItemsDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nama, setNama] = useState("");
  const [satuan, setSatuan] = useState("");

  async function onSubmit() {
    const trimmedNama = nama.trim();

    if (!trimmedNama) {
      toast.error("Nama tidak boleh kosong");
      return;
    }

    const trimmedSatuan = satuan.trim();
    if (!trimmedSatuan) {
      toast.error("Satuan tidak boleh kosong");
    }

    try {
      setIsSubmitting(true);

      const resp = await addEndpoint(trimmedNama, trimmedSatuan);

      onSuccess(resp.Data);
      setNama("");
      setSatuan("");
      onOpenChange(false);

      toast.success(`${nama_data} berhasil ditambahkan`);
    } catch {
      toast.error(`Gagal menambahkan ${nama_data}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Menambahkan {nama_data}</DialogTitle>
        </DialogHeader>
        <Field>
          <FieldLabel>Nama</FieldLabel>
          <FieldContent>
            <Input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder={`Masukkan nama ${nama_data}`}
            />
          </FieldContent>
        </Field>
        <Field>
          <FieldLabel>Satuan</FieldLabel>
          <FieldContent>
            <Input
              value={satuan}
              onChange={(e) => setSatuan(e.target.value)}
              placeholder={`Masukkan satuan ${nama_data}`}
            />
          </FieldContent>
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant={"outline"}>Batal</Button>} />
          <Button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting || !nama.trim() || !satuan.trim()}
          >
            {isSubmitting ? (
              <>
                <Spinner />
                Menyimpan...
              </>
            ) : (
              "Tambah"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
