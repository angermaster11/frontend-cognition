import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../src/api";
import Editor from "@monaco-editor/react";

export default function ProblemPage() {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("");
  const [lang, setLang] = useState("python");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState(null);

  useEffect(() => {
    api.get(`/problems/${id}`).then((res) => {
      setProblem(res.data);
      setCode("# Write your solution here\n");
    });
  }, [id]);

  const runCode = async () => {
    const res = await api.post("/run", { language: lang, code, input });
    setOutput(res.data);
  };

  const submitCode = async () => {
    const res = await api.post("/submit", { language: lang, code, problem_id: parseInt(id) });
    setOutput(res.data);
  };

  if (!problem) return <div className="p-6">Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen">
      {/* Problem Description */}
      <div className="p-6 overflow-y-auto border-r">
        <h1 className="text-2xl font-bold mb-2">{problem.title}</h1>
        <div className="text-sm text-gray-600 mb-2">{problem.difficulty} • {problem.category}</div>
        <pre className="whitespace-pre-wrap">{problem.description}</pre>
        <div className="mt-4">
          <h2 className="font-semibold">Example Input:</h2>
          <pre className="bg-gray-100 p-2">{problem.example_input}</pre>
          <h2 className="font-semibold">Example Output:</h2>
          <pre className="bg-gray-100 p-2">{problem.example_output}</pre>
        </div>
        <div className="mt-4">
          <label className="block font-medium">Custom Input</label>
          <textarea
            className="w-full p-2 border rounded-md"
            rows="3"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></textarea>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={runCode} className="bg-blue-600 text-white px-4 py-2 rounded-md">Run</button>
          <button onClick={submitCode} className="bg-green-600 text-white px-4 py-2 rounded-md">Submit</button>
        </div>
        {output && (
          <div className="mt-4">
            <h2 className="font-semibold">Result:</h2>
            <pre className="bg-gray-800 text-white p-2 rounded-md">{JSON.stringify(output, null, 2)}</pre>
          </div>
        )}
      </div>

      {/* Code Editor */}
      <div className="h-full">
        <Editor
          height="100%"
          defaultLanguage={lang}
          language={lang}
          value={code}
          onChange={setCode}
          theme="vs-dark"
        />
      </div>
    </div>
  );
}
