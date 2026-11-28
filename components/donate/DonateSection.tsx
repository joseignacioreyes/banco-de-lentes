import { DonateForm } from "./DonateForm";
import { DonateRequirements } from "./DonateRequirements";

export function DonateSection() {
  return (
    <section id="donar" aria-labelledby="donar-titulo" className="bg-navy-50 py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <DonateRequirements />
        <DonateForm />
      </div>
    </section>
  );
}
