// delivery.js - ითვლის მიტანის საფასურს და გვეხმარება დავდაგინოთ მიტანა უფასო უნდა იყოს, თუ არა 
// წესები: უფასო მიტანა მხოლოდ მათთვის, ვინც წევრია (isMember) ან შეკვეთა უფრის ან აჭარბებს 50 ლარს orderTotal >= 50; 
// ყველა სხვა შემთხვევაში : 3 + 0.5 * distanceKm (მიტანის საფასური მანძილის შესაბამისად).

// data
const orderTotal = 25;
const distanceKm = 12;
const isMember = false;

// calculation
const qualifiesForFree = isMember || orderTotal >= 50;
const deliveryFee = qualifiesForFree ? 0 : 3 + 0.5 * distanceKm;

// decision
let decisionText;
if (qualifiesForFree) {
  decisionText = "Free delivery";
} else {
  decisionText = "Paid delivery";
}

// result
console.log(
  `Order: ${orderTotal}, distance: ${distanceKm} km, member: ${isMember} -> ${decisionText} (fee: ${deliveryFee}).`
);
