import { FormLogin } from "../components/FormLogin";

export const LoginPage = () => {
  return (
    <div className="font-sans text-slate-800 min-h-screen flex flex-col bg-linear-155 from-[#eef4ff] via-[#f5f3ff] to-[#fdf8ff] antialiased">
      <header className="w-full px-5 py-4.5 sm:px-9 sm:py-6">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-slate-700 font-bold text-xl tracking-tight"
        >
          <img src="/conga-logo.jpg" width={50} alt="" />
          <span>Administrativo promotores de ventas</span>
        </a>
      </header>

      <main className="flex-1 flex items-start sm:items-center justify-center px-5 pt-10 sm:pt-0 pb-10">
        <div className="w-full max-w-95 text-center">
          <div className="mb-7">
            <h1 className="text-2xl sm:text-[28px] font-bold text-slate-800 tracking-tight mb-2 flex items-center justify-center gap-1.5">
              Bienvenido a promotores de ventas
            </h1>
            <p className="text-sm text-slate-500">
              Administra tus promotores, tus listas y taquillas
            </p>
          </div>
          <FormLogin></FormLogin>
        </div>
      </main>
    </div>
  );
};
