import { Clock } from "lucide-react";

const schedule = [
  { day: "Segunda-feira", hours: "05:00 – 21:00" },
  { day: "Terça-feira", hours: "05:00 – 21:00" },
  { day: "Quarta-feira", hours: "05:00 – 21:00" },
  { day: "Quinta-feira", hours: "05:00 – 21:00" },
  { day: "Sexta-feira", hours: "05:00 – 21:00" },
  { day: "Sábado", hours: "07:00 – 11:00" },
  { day: "Domingo", hours: "Fechado", closed: true },
];

export default function HorarioFuncionamento() {
  return (
    <section id="horario" className="py-24 bg-black border-y border-white/5">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest">
            <Clock className="w-3 h-3" />
            <span>Disponibilidade</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">
            Horário de <span className="text-accent italic font-serif">Funcionamento</span>
          </h2>
          <p className="text-white/40 max-w-[600px] text-sm md:text-base leading-relaxed">
            Planeje seu treino com antecedência. Estamos prontos para te atender nos melhores horários.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white/5 rounded-2xl p-6 md:p-12 border border-white/10 backdrop-blur-sm">
          <div className="grid gap-4">
            {schedule.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 group transition-colors hover:bg-white/[0.02] px-4 -mx-4 rounded-lg"
              >
                <span className="text-white/70 font-medium group-hover:text-white transition-colors">
                  {item.day}
                </span>
                <span
                  className={`font-bold ${
                    item.closed ? "text-destructive" : "text-accent"
                  }`}
                >
                  {item.hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
