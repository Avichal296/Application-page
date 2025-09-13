import { Table, Button } from "@cloudscape-design/components";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { orgApplications, eventApplications } from "../data/Mock";

export default function ApplicationsTable() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);

  const applications = [...orgApplications, ...eventApplications];

  const columns = [
    { id: "id", header: "Application ID", cell: item => item.id },
    { id: "name", header: "Name", cell: item => item.name },
    { id: "type", header: "Type", cell: item => item.type },
    { id: "status", header: "Status", cell: item => item.status },
    { id: "submittedAt", header: "Submitted At", cell: item => item.submittedAt }
  ];

  return (
    <div className="p-6">
      <Button
        disabled={selected.length === 0}
        onClick={() => navigate(`/applications/${selected[0].id}`)}
      >
        View
      </Button>

      <Table
        columnDefinitions={columns}
        items={applications}
        selectionType="single"
        selectedItems={selected}
        onSelectionChange={({ detail }) => setSelected(detail.selectedItems)}
      />
    </div>
  );
}
