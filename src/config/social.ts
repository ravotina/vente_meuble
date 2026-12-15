// Renseigner les profils officiels et le numéro international (chiffres uniquement).
export const socialConfig: { facebook: string; linkedin: string; x: string; whatsappNumber: string } = {
  facebook: "",
  linkedin: "",
  x: "",
  whatsappNumber: "",
};
export function whatsappUrl() {
  const number = socialConfig.whatsappNumber.replace(/[^0-9]/g, "");
  return number ? `https://wa.me/${number}` : "";
}
