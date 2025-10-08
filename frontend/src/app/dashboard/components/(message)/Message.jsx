"use client";
import React, { useState } from "react";
import { Eye } from "lucide-react";

const SmsCard = ({ type }) => {
  const [formData, setFormData] = useState({
    number: "",
    group: "",
    message: "",
    isNepali: false,
    file: null,
  });

  const handleReset = () =>
    setFormData({
      number: "",
      group: "",
      message: "",
      isNepali: false,
      file: null,
    });

  const handleSend = () => {
    console.clear();
    console.log(`${type} Data:`, formData);
  };

  const handleViewInvalid = () => alert("Show invalid numbers list...");
  const handleViewDuplicate = () => alert("Show duplicate numbers list...");

  return (
    <div className="bg-white p-5 rounded-lg shadow-md w-full lg:w-1/3">
      <h3 className="font-semibold mb-3 text-gray-700">{type}</h3>

      {type === "Single SMS" && (
        <input
          type="text"
          placeholder="Enter mobile number here"
          value={formData.number}
          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}

      {type === "Group SMS" && (
        <select
          value={formData.group}
          onChange={(e) => setFormData({ ...formData, group: e.target.value })}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Groups</option>
          <option value="Group 1">Group 1</option>
          <option value="Group 2">Group 2</option>
        </select>
      )}

      {type === "Bulk SMS" && (
        <div className="mb-3">
          <label className="block border-2 border-dashed border-gray-300 rounded p-4 text-center text-gray-400 cursor-pointer hover:border-blue-400 hover:text-blue-500">
            Drop or click here to upload file
            <input
              type="file"
              accept=".csv,.txt,.xlsx"
              onChange={(e) =>
                setFormData({ ...formData, file: e.target.files[0] })
              }
              className="hidden"
            />
          </label>

          {formData.file && (
            <p className="text-sm text-green-600 mt-1">
              {formData.file.name} selected
            </p>
          )}

          <div className="text-sm mt-2">
            Download Sample:{" "}
            <span className="text-blue-600 underline cursor-pointer">
              .xlsx
            </span>{" "}
            |{" "}
            <span className="text-blue-600 underline cursor-pointer">.txt</span>{" "}
            |{" "}
            <span className="text-blue-600 underline cursor-pointer">.csv</span>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mb-2">
        <input
          type="checkbox"
          checked={formData.isNepali}
          onChange={() =>
            setFormData({ ...formData, isNepali: !formData.isNepali })
          }
          className="cursor-pointer"
        />
        <span>Type in Nepali</span>
        <span className="ml-auto text-blue-500 underline cursor-pointer text-sm">
          SMS Templates
        </span>
      </div>

      <textarea
        placeholder="Type your message here..."
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        className="w-full border border-gray-300 rounded px-3 py-2 mb-3 h-24 focus:outline-none focus:ring-2 focus:ring-blue-400"
      ></textarea>

      <div className="flex flex-wrap gap-2 mb-2 text-sm">
        <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded">
          Typed
        </span>
        <span className="bg-green-200 text-green-700 px-2 py-1 rounded">
          Characters: {formData.message.length}
        </span>
        <span className="bg-orange-200 text-orange-700 px-2 py-1 rounded">
          Length
        </span>
        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
          Standard
        </span>
      </div>

      <div className="text-sm mb-3 space-y-1">
        <div>
          Numbers: <span className="text-red-500">0</span>{" "}
          <span className="text-blue-600">(NT 0 NC 0 SC 0)</span>
        </div>
        <div>Rate: Rs. 0.9</div>

        {type === "Bulk SMS" && (
          <>
            <div className="flex items-center gap-2">
              Invalid: <span className="text-red-500">0</span>
              <button
                onClick={handleViewInvalid}
                className="text-gray-500 hover:text-blue-600"
              >
                <Eye size={16} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              Duplicate: <span className="text-red-500">0</span>
              <button
                onClick={handleViewDuplicate}
                className="text-gray-500 hover:text-blue-600"
              >
                <Eye size={16} />
              </button>
            </div>
          </>
        )}

        <div>
          Total Cost:{" "}
          <span className="text-blue-600">(0.00 + 0.00 + 0.00)</span> : 0.00
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleReset}
          className="flex-1 border border-red-500 text-red-500 px-4 py-2 rounded hover:bg-red-50 transition"
        >
          RESET
        </button>
        <button
          onClick={handleSend}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          SEND
        </button>
      </div>
    </div>
  );
};

export default function Message() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-6">
        <SmsCard type="Single SMS" />
        <SmsCard type="Group SMS" />
        <SmsCard type="Bulk SMS" />
      </div>
    </div>
  );
}
