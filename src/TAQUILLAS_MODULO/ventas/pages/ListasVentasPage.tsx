// pages/ListasVentasPage.tsx
import { useCallback, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ListaSorteos, type SorteoItem } from "../componentes/ListaSorteos";
import {
  ListaFormularioInputs,
  type VendedorSeleccionadoInfo,
} from "../componentes/ListaFormularioInputs";
import { ModalAnularLista } from "../componentes/ModalAnularLista";
import { useGetSorteos } from "../hooks/useGetSorteos";
import { useCrearLista } from "../hooks/useCrearLista";
import { getListaSchema, type ListaSchemaType } from "../zod/lista.schema.zod";
import { generarComprobanteListaPdf } from "../functions/generarPdfRifa";
import { ListaVistaPreliminar } from "../componentes/ListaVentaPreliminar";
import { ListaBotonesAccion } from "../componentes/ListaBotonesAction";

export const ListasVentasPage = () => {
  const [sorteosAbiertos, setSorteosAbiertos] = useState(false);
  const [pageSorteos, setPageSorteos] = useState(1);
  const [sorteoManual, setSorteoManual] = useState<SorteoItem | null>(null);
  const [vendedorActivo, setVendedorActivo] =
    useState<VendedorSeleccionadoInfo | null>(null);
  const [imagenPreview, setImagenPreview] = useState<string | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [modalAnularAbierto, setModalAnularAbierto] = useState(false);

  const limitSorteos = 10;
  const { data: sorteosData, isPending: isLoadingSorteos } = useGetSorteos({
    page: pageSorteos,
    limit: limitSorteos,
  });

  const sorteosDisponibles = sorteosData?.sorteos ?? [];
  const totalPagesSorteos =
    sorteosData?.totalPages ??
    (Math.ceil((sorteosData?.total ?? 0) / limitSorteos) || 1);

  const sorteoActivo = sorteoManual ?? sorteosDisponibles[0] ?? null;

  const schema = useMemo(() => getListaSchema(), []);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
    watch,
  } = useForm<ListaSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      titulo: "",
      moneda: "BS",
      numero: "",
      letra: "A",
      monto: undefined,
      sorteoId: 0,
      vendedorId: 0,
      imagen: undefined,
    },
  });

  const valoresForm = useWatch({ control });
  const { mutate: crearLista, isPending: isCreating } = useCrearLista();

  const handleImagenSelect = useCallback((file: File) => {
    setImagenPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }, []);

  const handleReset = useCallback(() => {
    reset({
      titulo: "",
      moneda: "BS",
      numero: "",
      letra: "A",
      monto: undefined,
      sorteoId: sorteoActivo?.id ?? 0,
      vendedorId: 0,
      imagen: undefined,
    });
    setVendedorActivo(null);
    setImagenPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setFileInputKey((prev) => prev + 1);
    setResetSignal((prev) => prev + 1);
  }, [reset, sorteoActivo]);

  const onSubmit = (values: ListaSchemaType) => {
    const sorteoIdFinal = values.sorteoId || sorteoActivo?.id || 0;
    const { imagen, ...payloadBackend } = values;

    crearLista(
      { ...payloadBackend, sorteoId: sorteoIdFinal },
      {
        onSuccess: async (respuestaServidor) => {
          await generarComprobanteListaPdf({
            idLista: respuestaServidor?.id,
            titulo: values.titulo,
            numero: values.numero,
            sorteoNombre: sorteoActivo?.nombreSorteo ?? "",
            sorteoHora: sorteoActivo?.horaSorteo ?? "",
            createdAt: respuestaServidor?.createdAt,
            monto: values.monto,
            moneda: values.moneda,
            vendedorNombre: vendedorActivo?.nombre ?? "",
            vendedorTelefono: vendedorActivo?.telefono ?? "",
            imagenFile: imagen,
          });
          handleReset();
        },
      },
    );
  };

  return (
    <div className="p-2 sm:p-6 max-w-7xl w-full mx-auto space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Panel de Listas
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Genera listas y previsualiza el comprobante antes de enviarlo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <ListaSorteos
          sorteosAbiertos={sorteosAbiertos}
          setSorteosAbiertos={setSorteosAbiertos}
          sorteos={sorteosDisponibles}
          sorteoSeleccionado={sorteoActivo}
          onSelectSorteo={(sorteo) => {
            setSorteoManual(sorteo);
            setValue("sorteoId", sorteo.id, { shouldValidate: true });
          }}
          isLoading={isLoadingSorteos}
          page={pageSorteos}
          totalPages={totalPagesSorteos}
          onPageChange={setPageSorteos}
        />

        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden col-span-1 md:col-span-3 lg:col-span-4">
          <div className="px-4 sm:px-6 py-4 border-b border-slate-100">
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Completa los datos de la lista
            </h2>
            <p className="text-xs text-slate-400">
              Ingresa la cédula del vendedor, el número de 3 cifras, monto,
              moneda e imagen.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-4 sm:p-6 space-y-6"
          >
            {errors.sorteoId && (
              <p className="text-red-600 bg-red-50 px-3 py-2 rounded-md text-xs font-medium">
                {errors.sorteoId.message}
              </p>
            )}

            <ListaFormularioInputs
              key={resetSignal}
              register={register}
              errors={errors}
              setValue={setValue}
              imagenNombre={valoresForm.imagen?.name}
              fileInputKey={fileInputKey}
              onImagenSelect={handleImagenSelect}
              onVendedorChange={setVendedorActivo}
              watch={watch}
            />

            <ListaVistaPreliminar
              sorteo={sorteoActivo}
              titulo={valoresForm.titulo}
              vendedor={vendedorActivo}
              numero={valoresForm.numero}
              letra={valoresForm.letra}
              monto={valoresForm.monto}
              moneda={valoresForm.moneda}
              imagenPreview={imagenPreview}
            />

            <ListaBotonesAccion
              isCreating={isCreating}
              onOpenAnular={() => setModalAnularAbierto(true)}
              onReset={handleReset}
            />
          </form>
        </div>
      </div>

      <ModalAnularLista
        isOpen={modalAnularAbierto}
        onClose={() => setModalAnularAbierto(false)}
      />
    </div>
  );
};
