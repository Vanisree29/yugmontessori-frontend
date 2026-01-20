import React, { useState, useEffect } from "react";
import { Plus, X, Save, Edit2, XCircle, GraduationCap } from "lucide-react";
import toast from "react-hot-toast";
import { useClasses, useConfigs, useSyncClasses } from "../../hooks/use.admin";
import { useNavigate } from "react-router-dom";

export default function Classes() {
  const {
    data: configs,
    isLoading: configsLoading,
    error: configsError,
  } = useConfigs();
  const {
    data: classesData,
    isLoading: classesLoading,
    error: classesError,
  } = useClasses();

  const navigate = useNavigate();

  const syncClassesMutation = useSyncClasses();

  // Extract available houses from config
  const availableHouses =
    configs?.find((c) => c.keyname === "HouseNames")?.value || [];

  const [classes, setClasses] = useState([]);
  const [originalClasses, setOriginalClasses] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [selectedHouses, setSelectedHouses] = useState([]);

  // Load classes from backend
  useEffect(() => {
    if (classesData) {
      // Group classes by grade
      const groupedClasses = classesData.reduce((acc, curr) => {
        const existing = acc.find((item) => item.name === curr.grade);
        if (existing) {
          existing.houses.push(curr.section);
        } else {
          acc.push({
            id: curr.id,
            name: curr.grade,
            houses: [curr.section],
            year: curr.year,
          });
        }
        return acc;
      }, []);

      setClasses(groupedClasses);
      setOriginalClasses(JSON.parse(JSON.stringify(groupedClasses)));
    }
  }, [classesData]);

  const hasChanges = () => {
    return JSON.stringify(classes) !== JSON.stringify(originalClasses);
  };

  const handleEdit = () => {
    setIsEditing(true);
    toast.success("Edit mode enabled");
  };

  const handleCancel = () => {
    setClasses(JSON.parse(JSON.stringify(originalClasses)));
    setIsEditing(false);
    toast("Changes discarded", { icon: "↩️" });
  };

  const handleSaveClick = () => {
    if (!hasChanges()) {
      toast.error("No changes to save");
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmSave = async () => {
    setShowConfirmModal(false);

    try {
      const currentYear = "2025 - 2026";

      // Save each class with its houses
      const promises = classes.map((classItem) => {
        return syncClassesMutation.mutateAsync({
          grade: classItem.name,
          houses: classItem.houses,
          year: classItem.year || currentYear,
        });
      });

      await Promise.all(promises);

      setOriginalClasses(JSON.parse(JSON.stringify(classes)));
      setIsEditing(false);
      toast.success("Classes saved successfully!");
    } catch (error) {
      console.error("Error saving classes:", error);
      toast.error("Failed to save classes. Please try again.");
    }
  };

  const handleAddClass = () => {
    if (!newClassName.trim()) {
      toast.error("Please enter a class name");
      return;
    }
    if (selectedHouses.length === 0) {
      toast.error("Please select at least one house");
      return;
    }

    // Check if class already exists
    if (
      classes.some((c) => c.name.toLowerCase() === newClassName.toLowerCase())
    ) {
      toast.error("Class with this name already exists");
      return;
    }

    const newClass = {
      id: Date.now(),
      name: newClassName.trim(),
      houses: selectedHouses,
      year: "2025 - 2026",
    };

    setClasses([...classes, newClass]);
    setNewClassName("");
    setSelectedHouses([]);
    setShowAddClassModal(false);
    toast.success("Class added successfully!");
  };

  const handleRemoveClass = (classId) => {
    setClasses(classes.filter((c) => c.id !== classId));
    toast.success("Class removed");
  };

  const handleAddHouse = (classId, house) => {
    const classToUpdate = classes.find((c) => c.id === classId);

    if (classToUpdate.houses.includes(house)) {
      toast.error("House already exists in this class");
      return;
    }

    if (classToUpdate.houses.length >= availableHouses.length) {
      toast.error(
        `Cannot add more houses. Maximum ${availableHouses.length} houses allowed.`
      );
      return;
    }

    setClasses(
      classes.map((c) =>
        c.id === classId ? { ...c, houses: [...c.houses, house] } : c
      )
    );
  };

  const handleRemoveHouse = (classId, house) => {
    const classToUpdate = classes.find((c) => c.id === classId);

    if (classToUpdate.houses.length === 1) {
      toast.error("Class must have at least one house");
      return;
    }

    setClasses(
      classes.map((c) =>
        c.id === classId
          ? { ...c, houses: c.houses.filter((h) => h !== house) }
          : c
      )
    );
  };

  const toggleHouseSelection = (house) => {
    if (selectedHouses.includes(house)) {
      setSelectedHouses(selectedHouses.filter((h) => h !== house));
    } else {
      setSelectedHouses([...selectedHouses, house]);
    }
  };

  if (configsLoading || classesLoading) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">Loading classes...</p>
        </div>
      </div>
    );
  }

  if (configsError || classesError) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p className="text-base font-semibold">Error loading data</p>
          <p className="text-xs mt-1">
            {configsError?.message || classesError?.message}
          </p>
        </div>
      </div>
    );
  }

  if (availableHouses.length === 0) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-600">
          <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p className="text-base font-semibold">No Houses Configured</p>
          <p className="text-xs mt-1">
            Please add House Names in Settings first before creating classes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-2 sm:p-3">
      <div>
        {/* Header */}
        <div className="mb-3 flex items-center justify-end">
          <div className="flex flex-col sm:flex-row gap-2">
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1.5 font-medium text-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowAddClassModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1.5 font-medium text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Class
                </button>

                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors flex items-center gap-1.5 font-medium text-sm"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>

                <button
                  onClick={handleSaveClick}
                  disabled={!hasChanges() || syncClassesMutation.isPending}
                  className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                    hasChanges()
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  {syncClassesMutation.isPending ? "Saving..." : "Save"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {classes.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white rounded-md shadow-sm border border-gray-200 p-4"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-gray-900">
                  {classItem.name}
                </h3>

                {isEditing && (
                  <button
                    onClick={() => handleRemoveClass(classItem.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-xs mb-1 text-gray-500">Sections</p>
              <div className="flex flex-wrap gap-2">
                {classItem.houses.map((house) => (
                  <div
                    onClick={() => {
                      const section = classesData.find(
                        (e) => e.grade === classItem.name && e.section === house
                      );
                      navigate(`/teachers/subjects/${section.id}`);
                    }}
                    key={house}
                    className="relative cursor-pointer group"
                  >
                    <div className="bg-purple-500 px-2 py-1 rounded flex items-center justify-center shadow">
                      <span className="text-white font-bold text-xs text-center">
                        {house}
                      </span>
                    </div>

                    {isEditing && (
                      <button
                        onClick={() => handleRemoveHouse(classItem.id, house)}
                        className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}

                {/* Add house dropdown */}
                {isEditing &&
                  classItem.houses.length < availableHouses.length && (
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAddHouse(classItem.id, e.target.value);
                          e.target.value = "";
                        }
                      }}
                      className="px-2 py-1 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors text-gray-600 text-xs font-medium text-center"
                    >
                      <option value="">+ Add</option>
                      {availableHouses
                        .filter((h) => !classItem.houses.includes(h))
                        .map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                    </select>
                  )}
              </div>

              <p className="text-xs text-gray-500 mt-2">
                {classItem.houses.length} house
                {classItem.houses.length !== 1 ? "s" : ""} (max{" "}
                {availableHouses.length})
              </p>
            </div>
          ))}

          {classes.length === 0 && (
            <div className="col-span-3 text-center py-12 text-gray-500">
              <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-sm">No classes available yet.</p>
              <p className="text-xs mt-1">
                Click "Edit" then "Add Class" to create your first class.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Class Modal */}
      {showAddClassModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-5 max-w-md w-full mx-4">
            <h3 className="text-base font-semibold text-gray-900 mb-3">
              Add New Class
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">
                  Class Name
                </label>
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="e.g., Grade 6"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Select Houses
                </label>

                <div className="flex flex-wrap gap-2">
                  {availableHouses.map((house) => (
                    <button
                      key={house}
                      onClick={() => toggleHouseSelection(house)}
                      className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                        selectedHouses.includes(house)
                          ? "bg-purple-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {house}
                    </button>
                  ))}
                </div>

                {selectedHouses.length > 0 && (
                  <p className="text-xs text-gray-500 mt-2">
                    {selectedHouses.length} house
                    {selectedHouses.length !== 1 ? "s" : ""} selected
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-2 justify-end mt-4">
              <button
                onClick={() => {
                  setShowAddClassModal(false);
                  setNewClassName("");
                  setSelectedHouses([]);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors text-sm font-medium"
              >
                Cancel
              </button>

              <button
                onClick={handleAddClass}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors text-sm font-medium"
              >
                Add Class
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-5 max-w-md w-full mx-4">
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Confirm Changes
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Do you want to save the updated classes with their houses? This
              will update the class structure for your school.
            </p>

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium"
              >
                Cancel
              </button>

              <button
                onClick={confirmSave}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
