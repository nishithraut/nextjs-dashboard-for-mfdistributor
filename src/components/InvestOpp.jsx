export default function InvestmentOpportunities() {
  const data = [
    {
      title: "HDFC Mid Cap",
      percentage: "99%",
      description: "of your investors can benefit from HDFC Mid cap."
    },
    {
      title: "HDFC Equity Fund",
      percentage: "60%",
      description: "of your investors have not invested in HDFC Equity Fund."
    },
    {
      title: "Capital Builder",
      percentage: "20%",
      description: "of your investors can benefit from HDFC Capital Builder Plan."
    }
  ];

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.map((item, idx) => (
          <div key={idx} className="border-l-4 border-gray-800 pl-4">
            <h3 className="font-bold text-gray-800">{item.title}</h3>
            <p className="text-lg font-semibold text-blue-600">{item.percentage}</p>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
