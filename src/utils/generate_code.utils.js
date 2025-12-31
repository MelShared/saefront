export function generateCode(sistemRequest, memberCode, request_type, number) {
  const paddedNumber = String(number).padStart(6, "0");
  return `${sistemRequest}-${memberCode}-${request_type}-${paddedNumber}`;
}
