// import React from 'react'

// const exportCSV = () => {
//   return (
//     <div>exportCSV</div>
//   )
// }

// export default exportCSV

// src/utils/exportCSV.jsx
const exportToCSV = (data, filename) => {
  const headers = ["Description", "Amount", "Category", "Date"];
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      [`"${row.description}"`, row.amount, `"${row.category}"`, row.date].join(
        ","
      )
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};
export default exportToCSV;
