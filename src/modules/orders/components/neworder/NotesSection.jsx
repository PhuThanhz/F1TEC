import React from "react";

const NotesSection = ({ formData, onInputChange }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h2 className="font-semibold mb-4">Ghi chú</h2>
      <textarea
        name="notes"
        value={formData.notes}
        onChange={onInputChange}
        rows={3}
        placeholder="Nhập ghi chú"
        className="w-full border border-gray-300 rounded-lg p-2"
      />
    </div>
  );
};

export default NotesSection;
