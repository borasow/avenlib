import OutilShell, { outilMetadata } from "@/components/calc/OutilShell";
import ImpotCalc from "@/components/calc/ImpotCalc";

export const metadata = outilMetadata("calcul-impot-revenu");

export default function Page() {
  return (
    <OutilShell slug="calcul-impot-revenu" methode={<><p>Barème progressif 2027 appliqué au quotient familial (revenu divisé par le nombre de parts) : 0 % jusqu'à 11 855 €, 11 % jusqu'à 30 230 €, 30 % jusqu'à 86 438 €, 41 % jusqu'à 185 919 €, 45 % au-delà. L'avantage des demi-parts supplémentaires est plafonné à 1 847 € par demi-part.</p></>}>
      <ImpotCalc />
    </OutilShell>
  );
}
