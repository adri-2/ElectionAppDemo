import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  CheckCircle,
  Upload,
  MapPin,
  Users,
  TrendingUp,
  FileText,
  Home,
  BarChart3,
  Trash2,
  Eye,
} from "lucide-react";

const ElectionApp = () => {
  const [mode, setMode] = useState("dashboard");
  const [step, setStep] = useState(1);

  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedArrondissement, setSelectedArrondissement] = useState("");
  const [pollingStation, setPollingStation] = useState("");

  const [votes, setVotes] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const regions = {
    Centre: {
      Mfoundi: [
        "Yaoundé I",
        "Yaoundé II",
        "Yaoundé III",
        "Yaoundé IV",
        "Yaoundé V",
        "Yaoundé VI",
        "Yaoundé VII",
      ],
      "Haute-Sanaga": ["Nanga-Eboko", "Minta", "Nsem"],
    },
    Littoral: {
      Wouri: ["Douala I", "Douala II", "Douala III", "Douala IV", "Douala V"],
      Nkam: ["Yabassi", "Yingui"],
    },
    Ouest: {
      Mifi: ["Bafoussam I", "Bafoussam II", "Bafoussam III"],
      Bamboutos: ["Mbouda", "Galim"],
    },
    Nord: {
      Bénoué: ["Garoua I", "Garoua II", "Garoua III"],
      "Mayo-Louti": ["Guider", "Mayo-Oulo"],
    },
    "Extrême-Nord": {
      Diamaré: ["Maroua I", "Maroua II", "Maroua III"],
      "Mayo-Sava": ["Mora", "Kolofata"],
    },
    Sud: {
      Océan: ["Kribi", "Campo"],
      Mvila: ["Ebolowa", "Sangmélima"],
    },
    Est: {
      "Haut-Nyong": ["Abong-Mbang", "Mindourou"],
      "Boumba-et-Ngoko": ["Yokadouma", "Moloundou"],
    },
    Adamaoua: {
      Vina: ["Ngaoundéré I", "Ngaoundéré II", "Ngaoundéré III"],
      Mbéré: ["Meiganga", "Djohong"],
    },
    "Nord-Ouest": {
      Mezam: ["Bamenda I", "Bamenda II", "Bamenda III"],
      Momo: ["Mbengwi", "Andek"],
    },
    "Sud-Ouest": {
      Fako: ["Buea", "Limbe", "Tiko"],
      Meme: ["Kumba", "Mbonge"],
    },
  };

  const candidates = [
    { id: 1, name: "ISSA TCHIROMA BAKARY", party: "FSNC", color: "#3b82f6" },
    { id: 2, name: "PAUL BIYA", party: "RDPC", color: "#ef4444" },
    { id: 3, name: "CABRAL LIBII", party: "PCRN", color: "#10b981" },
    { id: 4, name: "BELLO BOUBA MAIGARI", party: "UNDP", color: "#f59e0b" },
    { id: 5, name: "TOMAINO NDAM NJOYA", party: "UDC", color: "#8b5cf6" },
    { id: 6, name: "IYODI SAMUEL", party: "FDC", color: "#ec4899" },
    { id: 7, name: "ATEKI SETA CAXTON", party: "PAL", color: "#14b8a6" },
    { id: 8, name: "MATOMBA", party: "PURS", color: "#f97316" },
    { id: 9, name: "AKERE MUNA", party: "UNIVERS", color: "#6366f1" },
    { id: 10, name: "JOSHUA OSIH", party: "SDF", color: "#84cc16" },
    { id: 11, name: "BOUGA HAGBE JACQUES", party: "MCNC", color: "#06b6d4" },
    { id: 12, name: "PIERRE KWEMO", party: "UMS", color: "#a855f7" },
  ];

  const [submittedData, setSubmittedData] = useState([
    {
      id: 1,
      region: "Centre",
      department: "Mfoundi",
      arrondissement: "Yaoundé III",
      pollingStation: "École Publique de Mimboman",
      votes: {
        1: 67,
        2: 320,
        3: 89,
        4: 23,
        5: 12,
        6: 8,
        7: 15,
        8: 6,
        9: 34,
        10: 45,
        11: 11,
        12: 9,
      },
      totalVotes: 639,
      files: [
        { name: "PV_Mimboman_Page1.jpg", size: 2456789, type: "image/jpeg" },
        { name: "PV_Mimboman_Page2.jpg", size: 2234567, type: "image/jpeg" },
      ],
      timestamp: "14/10/2025 14:30",
      submittedBy: "Observateur - Jean MBALLA",
    },
    {
      id: 2,
      region: "Littoral",
      department: "Wouri",
      arrondissement: "Douala II",
      pollingStation: "Lycée de Deido",
      votes: {
        1: 123,
        2: 412,
        3: 67,
        4: 34,
        5: 18,
        6: 12,
        7: 22,
        8: 9,
        9: 45,
        10: 89,
        11: 15,
        12: 14,
      },
      totalVotes: 860,
      files: [
        { name: "PV_Deido_Complet.jpg", size: 3456789, type: "image/jpeg" },
      ],
      timestamp: "14/10/2025 15:45",
      submittedBy: "Observateur - Marie NGONO",
    },
    {
      id: 3,
      region: "Ouest",
      department: "Mifi",
      arrondissement: "Bafoussam I",
      pollingStation: "Bureau Central Marché A",
      votes: {
        1: 190,
        2: 267,
        3: 34,
        4: 45,
        5: 23,
        6: 17,
        7: 19,
        8: 11,
        9: 28,
        10: 100,
        11: 21,
        12: 18,
      },
      totalVotes: 773,
      files: [
        { name: "PV_Bafoussam_Bureau1.jpg", size: 2789456, type: "image/jpeg" },
        {
          name: "PV_Bafoussam_Signatures.jpg",
          size: 1987654,
          type: "image/jpeg",
        },
      ],
      timestamp: "14/10/2025 16:20",
      submittedBy: "Observateur - Paul KAMGA",
    },
    {
      id: 4,
      region: "Centre",
      department: "Mfoundi",
      arrondissement: "Yaoundé VI",
      pollingStation: "École Publique Biyem-Assi",
      votes: {
        1: 289,
        2: 52,
        3: 98,
        4: 29,
        5: 16,
        6: 11,
        7: 18,
        8: 7,
        9: 41,
        10: 73,
        11: 13,
        12: 12,
      },
      totalVotes: 659,
      files: [{ name: "PV_BiyemAssi.jpg", size: 3123456, type: "image/jpeg" }],
      timestamp: "14/10/2025 17:10",
      submittedBy: "Observateur - Sophie ATANGANA",
    },
    {
      id: 5,
      region: "Nord",
      department: "Bénoué",
      arrondissement: "Garoua I",
      pollingStation: "Bureau Central Garoua",
      votes: {
        1: 234,
        2: 89,
        3: 67,
        4: 178,
        5: 34,
        6: 23,
        7: 28,
        8: 15,
        9: 38,
        10: 56,
        11: 19,
        12: 22,
      },
      totalVotes: 803,
      files: [
        { name: "PV_Garoua_Principal.jpg", size: 2654321, type: "image/jpeg" },
      ],
      timestamp: "14/10/2025 18:00",
      submittedBy: "Observateur - Amadou ISSA",
    },
    {
      id: 6,
      region: "Sud-Ouest",
      department: "Fako",
      arrondissement: "Buea",
      pollingStation: "Government High School Buea",
      votes: {
        1: 199,
        2: 198,
        3: 43,
        4: 28,
        5: 31,
        6: 19,
        7: 24,
        8: 13,
        9: 56,
        10: 100,
        11: 17,
        12: 22,
      },
      totalVotes: 750,
      files: [{ name: "PV_Buea_GHS.jpg", size: 2987654, type: "image/jpeg" }],
      timestamp: "14/10/2025 18:30",
      submittedBy: "Observateur - John TANYI",
    },
  ]);

  useEffect(() => {
    const initialVotes = {};
    candidates.forEach((c) => (initialVotes[c.id] = 0));
    setVotes(initialVotes);
  }, []);

  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
    setSelectedDepartment("");
    setSelectedArrondissement("");
  };

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value);
    setSelectedArrondissement("");
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const filesWithPreview = files.map((file) => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: URL.createObjectURL(file),
    }));
    setUploadedFiles([...uploadedFiles, ...filesWithPreview]);
  };

  const removeFile = (index) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
  };

  const handleSubmit = () => {
    const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
    const submission = {
      id: Date.now(),
      region: selectedRegion,
      department: selectedDepartment,
      arrondissement: selectedArrondissement,
      pollingStation,
      votes: { ...votes },
      totalVotes,
      files: uploadedFiles,
      timestamp: new Date().toLocaleString("fr-FR"),
      submittedBy: "Observateur Citoyen",
    };
    setSubmittedData([...submittedData, submission]);
    setStep(4);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedRegion("");
    setSelectedDepartment("");
    setSelectedArrondissement("");
    setPollingStation("");
    const initialVotes = {};
    candidates.forEach((c) => (initialVotes[c.id] = 0));
    setVotes(initialVotes);
    setUploadedFiles([]);
  };

  const getTotalVotesByCandidate = () => {
    const totals = {};
    candidates.forEach((c) => (totals[c.id] = 0));
    submittedData.forEach((submission) => {
      Object.keys(submission.votes).forEach((candidateId) => {
        totals[candidateId] += submission.votes[candidateId];
      });
    });
    return totals;
  };

  const getChartData = () => {
    const totals = getTotalVotesByCandidate();
    return candidates
      .map((c) => ({
        name: c.name.split(" ").pop(),
        votes: totals[c.id],
        fullName: c.name,
        party: c.party,
        color: c.color,
      }))
      .sort((a, b) => b.votes - a.votes);
  };

  const getRegionData = () => {
    const regionVotes = {};
    submittedData.forEach((submission) => {
      if (!regionVotes[submission.region]) {
        regionVotes[submission.region] = 0;
      }
      regionVotes[submission.region] += submission.totalVotes;
    });
    return Object.keys(regionVotes).map((region) => ({
      name: region,
      votes: regionVotes[region],
    }));
  };

  if (mode === "dashboard") {
    const chartData = getChartData();
    const regionData = getRegionData();
    const totalVotes = submittedData.reduce((sum, s) => sum + s.totalVotes, 0);
    const totalStations = submittedData.length;
    const totalPVs = submittedData.reduce((sum, s) => sum + s.files.length, 0);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-2xl p-6 mb-6 border-t-4 border-blue-600">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                  <BarChart3 className="text-blue-600" size={40} />
                  Tableau de Bord Électoral 🇨🇲
                </h1>
                <p className="text-gray-600 text-lg">
                  Visualisation en temps réel des résultats collectés
                </p>
              </div>
              <button
                onClick={() => setMode("entry")}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl font-semibold"
              >
                <Home size={20} />
                Nouvelle Saisie
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm mb-1 font-semibold">
                    Total des Votes
                  </p>
                  <p className="text-4xl font-bold">
                    {totalVotes.toLocaleString()}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 p-4 rounded-full">
                  <Users size={36} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm mb-1 font-semibold">
                    Bureaux de Vote
                  </p>
                  <p className="text-4xl font-bold">{totalStations}</p>
                </div>
                <div className="bg-white bg-opacity-20 p-4 rounded-full">
                  <MapPin size={36} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm mb-1 font-semibold">
                    PV Collectés
                  </p>
                  <p className="text-4xl font-bold">{totalPVs}</p>
                </div>
                <div className="bg-white bg-opacity-20 p-4 rounded-full">
                  <FileText size={36} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-xl p-6 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                📊 Résultats par Candidat
              </h2>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-4 rounded-lg shadow-xl border-2 border-blue-500">
                            <p className="font-bold text-gray-800 text-lg">
                              {payload[0].payload.fullName}
                            </p>
                            <p className="text-sm text-gray-600">
                              {payload[0].payload.party}
                            </p>
                            <p className="text-blue-600 font-bold text-xl mt-2">
                              {payload[0].value.toLocaleString()} votes
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {((payload[0].value / totalVotes) * 100).toFixed(
                                2
                              )}
                              % du total
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="votes" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-xl p-6 border-l-4 border-green-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                🥧 Répartition des Votes
              </h2>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      percent > 0.05
                        ? `${name} ${(percent * 100).toFixed(1)}%`
                        : ""
                    }
                    outerRadius={120}
                    dataKey="votes"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div
                            className="bg-white p-4 rounded-lg shadow-xl border-2"
                            style={{ borderColor: payload[0].payload.color }}
                          >
                            <p className="font-bold text-gray-800">
                              {payload[0].payload.fullName}
                            </p>
                            <p className="text-sm text-gray-600">
                              {payload[0].payload.party}
                            </p>
                            <p
                              className="font-bold text-xl mt-2"
                              style={{ color: payload[0].payload.color }}
                            >
                              {payload[0].value.toLocaleString()} votes
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {((payload[0].value / totalVotes) * 100).toFixed(
                                2
                              )}
                              %
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-6 mb-6 border-l-4 border-purple-600">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              🏆 Top 5 Candidats
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {chartData.slice(0, 5).map((candidate, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border-2 hover:shadow-lg transition transform hover:scale-105"
                  style={{ borderColor: candidate.color }}
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg"
                      style={{ backgroundColor: candidate.color }}
                    >
                      {index + 1}
                    </div>
                    <p className="font-bold text-gray-800 text-sm mb-1">
                      {candidate.fullName}
                    </p>
                    <p className="text-xs text-gray-500 mb-2">
                      {candidate.party}
                    </p>
                    <p
                      className="text-2xl font-bold"
                      style={{ color: candidate.color }}
                    >
                      {candidate.votes.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {((candidate.votes / totalVotes) * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {regionData.length > 0 && (
            <div className="bg-white rounded-xl shadow-xl p-6 mb-6 border-l-4 border-orange-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                🗺️ Votes par Région
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={regionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="name"
                    angle={-15}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-3 rounded-lg shadow-xl border-2 border-orange-500">
                            <p className="font-semibold text-gray-800">
                              {payload[0].payload.name}
                            </p>
                            <p className="text-orange-600 font-bold text-lg">
                              {payload[0].value.toLocaleString()} votes
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="votes" fill="#f97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-xl p-6 border-l-4 border-indigo-600">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              📝 Dernières Soumissions
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold rounded-tl-lg">
                      Bureau de Vote
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold">
                      Localisation
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold">
                      Total Votes
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold">
                      PV
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold rounded-tr-lg">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {submittedData
                    .slice(-6)
                    .reverse()
                    .map((submission) => (
                      <tr
                        key={submission.id}
                        className="hover:bg-indigo-50 transition"
                      >
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                          {submission.pollingStation}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {submission.arrondissement}, {submission.department}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-lg font-bold text-blue-600">
                            {submission.totalVotes}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold">
                            <FileText size={12} />
                            {submission.files.length}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {submission.timestamp}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-6 border-t-4 border-green-600">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                📥 Collecte des Résultats Électoraux
              </h1>
              <p className="text-gray-600">République du Cameroun 🇨🇲</p>
            </div>
            {submittedData.length > 0 && (
              <button
                onClick={() => setMode("dashboard")}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition shadow-lg font-semibold"
              >
                <BarChart3 size={20} />
                Voir le Dashboard
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg transition ${
                    step >= s
                      ? "bg-green-500 text-white scale-110"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-24 h-2 mx-2 rounded-full transition ${
                      step > s ? "bg-green-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-3 text-sm font-semibold text-gray-600">
            <span>Localisation</span>
            <span>Bureau</span>
            <span>Résultats</span>
            <span>Confirmation</span>
          </div>
        </div>

        {step === 1 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <MapPin size={24} />
              Localisation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Région
                </label>
                <select
                  value={selectedRegion}
                  onChange={handleRegionChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Sélectionner une région</option>
                  {Object.keys(regions).map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Département
                </label>
                <select
                  value={selectedDepartment}
                  onChange={handleDepartmentChange}
                  disabled={!selectedRegion}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                >
                  <option value="">Sélectionner un département</option>
                  {selectedRegion &&
                    Object.keys(regions[selectedRegion]).map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Arrondissement
                </label>
                <select
                  value={selectedArrondissement}
                  onChange={(e) => setSelectedArrondissement(e.target.value)}
                  disabled={!selectedDepartment}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                >
                  <option value="">Sélectionner un arrondissement</option>
                  {selectedRegion &&
                    selectedDepartment &&
                    regions[selectedRegion][selectedDepartment].map(
                      (arrondissement) => (
                        <option key={arrondissement} value={arrondissement}>
                          {arrondissement}
                        </option>
                      )
                    )}
                </select>
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Nom du Bureau de Vote
              </label>
              <input
                type="text"
                value={pollingStation}
                onChange={(e) => setPollingStation(e.target.value)}
                placeholder="Entrez le nom du bureau de vote"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setStep(2)}
                disabled={
                  !selectedRegion ||
                  !selectedDepartment ||
                  !selectedArrondissement ||
                  !pollingStation
                }
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                Suivant
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <TrendingUp size={24} />
              Résultats des Votes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-96 overflow-y-auto">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {candidate.name}
                    </p>
                    <p className="text-xs text-gray-500">{candidate.party}</p>
                  </div>
                  <input
                    type="number"
                    min="0"
                    value={votes[candidate.id]}
                    onChange={(e) =>
                      setVotes({
                        ...votes,
                        [candidate.id]: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-20 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 text-right"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setStep(1)}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition shadow-lg font-semibold"
              >
                Précédent
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition shadow-lg font-semibold"
              >
                Suivant
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Upload size={24} />
              Téléchargement des PV
            </h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
              <input
                type="file"
                id="file-upload"
                multiple
                accept="image/*,application/pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 font-semibold mb-2">
                  Cliquez pour télécharger les PV
                </p>
                <p className="text-sm text-gray-500">Images ou PDF acceptés</p>
              </label>
            </div>
            {uploadedFiles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {uploadedFiles.map((fileWrapper, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 shadow-sm relative"
                  >
                    <button
                      onClick={() => removeFile(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                    {fileWrapper.type.startsWith("image/") ? (
                      <img
                        src={fileWrapper.preview}
                        alt={fileWrapper.name}
                        className="w-full h-32 object-cover rounded-md mb-2"
                      />
                    ) : (
                      <div className="w-full h-32 flex items-center justify-center bg-gray-100 rounded-md mb-2">
                        <FileText size={48} className="text-gray-400" />
                      </div>
                    )}
                    <p className="font-semibold text-gray-800 text-sm truncate">
                      {fileWrapper.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(fileWrapper.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition shadow-lg font-semibold"
              >
                Précédent
              </button>
              <button
                onClick={handleSubmit}
                disabled={uploadedFiles.length === 0}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                Soumettre
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <CheckCircle size={80} className="mx-auto text-green-500 mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Soumission Réussie !
            </h2>
            <p className="text-gray-600 mb-6">
              Vos résultats ont été enregistrés avec succès.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-gray-500 font-semibold">Région</p>
                  <p className="text-gray-800">{selectedRegion}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">
                    Département
                  </p>
                  <p className="text-gray-800">{selectedDepartment}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">
                    Arrondissement
                  </p>
                  <p className="text-gray-800">{selectedArrondissement}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">Bureau</p>
                  <p className="text-gray-800">{pollingStation}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">
                    Total Votes
                  </p>
                  <p className="text-gray-800 font-bold">
                    {Object.values(votes).reduce((a, b) => a + b, 0)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">
                    PV Téléchargés
                  </p>
                  <p className="text-gray-800 font-bold">
                    {uploadedFiles.length}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetForm}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg font-semibold"
              >
                Nouvelle Saisie
              </button>
              <button
                onClick={() => setMode("dashboard")}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition shadow-lg font-semibold"
              >
                Voir le Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ElectionApp;
