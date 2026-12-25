#Terminal output (`node delivery.js`)
lizalazarashvili@Lizas-MacBook-2 hw05-delivery % node delivery.js
Order: 42, distance: 6 km, member: false -> Paid delivery (fee: 6).
lizalazarashvili@Lizas-MacBook-2 hw05-delivery % node delivery.js
Order: 20, distance: 10 km, member: true -> Free delivery (fee: 0).
lizalazarashvili@Lizas-MacBook-2 hw05-delivery % node delivery.js
Order: 55, distance: 7 km, member: false -> Free delivery (fee: 0).
lizalazarashvili@Lizas-MacBook-2 hw05-delivery % node delivery.js
Order: 25, distance: 12 km, member: false -> Paid delivery (fee: 9).

#სატესტო შემთხვევები:
1. დავალების პირობის მონაცემები : არაწევრი (Not a member) (42,6,false) -> Paid delivery (fee: 6)
2. წევრი (Member) (20, 10 km, true) -> Free delivery (fee: 0)
3. 50+ შეკვეთა (55, 7 km, false) -> Free delivery (fee: 0)
4. 50 - შეკვეთა და დიდი მანძილი (25, 12 km, false) -> Paid delivery (fee: 9)

#Error: გაშვებისას შეცდომა არ ყოფილა, გამოთვლები სწორია, შედეგი ლოგიკურია 
