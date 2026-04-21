let teams = [
  {
    teamName: "Real Madrid",
    city: "Madrid",
    country: "Spain",
    topScorers: ["Ronaldo", "Benzema", "Hazard"],
    worldwideFansMillions: 798,
  },
  {
    teamName: "Barcelona",
    city: "Barcelona",
    country: "Spain",
    topScorers: ["Messi", "Suarez", "Puyol"],
    worldwideFansMillions: 738,
  },
  {
    teamName: "Manchester United",
    city: "Manchester",
    country: "England",
    topScorers: ["Cantona", "Rooney", "Ronaldo"],
    worldwideFansMillions: 755,
  },
  {
    teamName: "Manchester City",
    city: "Manchester",
    country: "England",
    topScorers: ["Sterling", "Aguero", "Haaland"],
    worldwideFansMillions: 537,
  },
  {
    teamName: "Brazil National Team",
    city: "Not applicable",
    country: "Brazil",
    topScorers: ["Ronaldinho", "Cafu", "Bebeto"],
    worldwideFansMillions: 950,
  },
  {
    teamName: "Argentina National Team",
    city: "Not applicable",
    country: "Argentina",
    topScorers: ["Messi", "Batistuta", "Maradona"],
    worldwideFansMillions: 888,
  },
  {
    teamName: "Atletico Madrid",
    city: "Madrid",
    country: "Spain",
    topScorers: ["Aragones", "Griezmann", "Torez"],
    worldwideFansMillions: 755,
  },
];

// teams.forEach((t) => {
//   db.collection("teams").add(t);
// });

// Show all teams in Spain
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams in Madrid, Spain
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .where("city", "==", "Madrid")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all national teams
// db.collection("teams")
//   .where("teamName", ">=", "A")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       if (doc.data().teamName.includes("National Team")) {
//         console.log(doc.data());
//       }
//     });
//   });

// Show all teams that are not in Spain
// db.collection("teams")
//   .where("country", "!=", "Spain")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams that are not in Spain or England
// db.collection("teams")
//   .where("country", "not-in", ["Spain", "England"])
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams in Spain with more than 700M fans
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .where("worldwideFansMillions", ">", 700)
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams with a number of fans in the range of 500M and 600M
// db.collection("teams")
//   .where("worldwideFansMillions", ">=", 500)
//   .where("worldwideFansMillions", "<=", 600)
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams where Ronaldo is a top scorer
// db.collection("teams")
//   .where("topScorers", "array-contains", "Ronaldo")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Show all teams where Ronaldo, Maradona, or Messi is a top scorer
// db.collection("teams")
//   .where("topScorers", "array-contains-any", ["Ronaldo", "Messi", "Maradona"])
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => console.log(doc.data()));
//   });

// Update Real Madrid worldwide fans
// db.collection("teams")
//   .where("teamName", "==", "Real Madrid")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams").doc(doc.id).update({
//         teamName: "Real Madrid FC",
//         worldwideFansMillions: 811,
//       });
//     });
//   });

// Update Barcelona worldwide fans
// db.collection("teams")
//   .where("teamName", "==", "Barcelona")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams").doc(doc.id).update({
//         teamName: "FC Barcelona",
//         worldwideFansMillions: 747,
//       });
//     });
//   });

// Update Real Madrid top scorers
// db.collection("teams")
//   .where("teamName", "==", "Real Madrid FC")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       // REMOVE Hazard
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           topScorers: firebase.firestore.FieldValue.arrayRemove("Hazard"),
//         });

//       // ADD Crispo
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           topScorers: firebase.firestore.FieldValue.arrayUnion("Crispo"),
//         });
//     });
//   });

// Update Barcelona top scorers
// db.collection("teams")
//   .where("teamName", "==", "FC Barcelona")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       // REMOVE Puyol
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           topScorers: firebase.firestore.FieldValue.arrayRemove("Puyol"),
//         });

//       // ADD Deco
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           topScorers: firebase.firestore.FieldValue.arrayUnion("Deco"),
//         });
//     });
//   });

// Add Real Madrid jersey colors
// db.collection("teams")
//   .where("teamName", "==", "Real Madrid FC")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           color: {
//             home: "White",
//             away: "Black",
//           },
//         });
//     });
//   });

// Add Barcelona jersey colors
// db.collection("teams")
//   .where("teamName", "==", "FC Barcelona")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams")
//         .doc(doc.id)
//         .update({
//           color: {
//             home: "Red",
//             away: "Gold",
//           },
//         });
//     });
//   });

// Update Real Madrid jersey colors
// db.collection("teams")
//   .where("teamName", "==", "Real Madrid FC")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams").doc(doc.id).update({
//         "color.away": "Purple",
//       });
//     });
//   });

// Update Barcelona jersey colors
// db.collection("teams")
//   .where("teamName", "==", "FC Barcelona")
//   .get()
//   .then((snapshot) => {
//     snapshot.forEach((doc) => {
//       db.collection("teams").doc(doc.id).update({
//         "color.away": "Pink",
//       });
//     });
//   });
