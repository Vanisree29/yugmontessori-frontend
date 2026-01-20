import React, { useState, useEffect } from "react";
import { Plus, X, Save, Settings, Edit2, XCircle, Trash2 } from "lucide-react";
import {
  useAddConfig,
  useConfigs,
  useUpdateConfig,
} from "../../hooks/use.admin";

export default function SettingsPage() {
  const { data: configs, isLoading, error } = useConfigs();
  const addConfigMutation = useAddConfig();
  const updateConfigMutation = useUpdateConfig();

  const [settings, setSettings] = useState({});
  const [originalSettings, setOriginalSettings] = useState({});
  const [newItems, setNewItems] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Parse array values based on type
  const parseValue = (value, type) => {
    if (!value || !Array.isArray(value) || value.length === 0) {
      if (type === "array" || type === "weekdays") return [];
      if (type === "breaks") return [];
      return "";
    }

    switch (type) {
      case "time":
      case "number":
        return value[0] || "";
      case "breaks":
        try {
          return JSON.parse(value[0]);
        } catch {
          return [];
        }
      case "weekdays":
      case "array":
      default:
        return value;
    }
  };

  // Convert internal state back to array format for API
  const serializeValue = (value, type) => {
    switch (type) {
      case "time":
      case "number":
        return [String(value)];
      case "breaks":
        return [JSON.stringify(value)];
      case "weekdays":
      case "array":
      default:
        return value;
    }
  };

  useEffect(() => {
    if (configs) {
      const settingsObj = {};
      const newItemsObj = {};

      configs.forEach((config) => {
        settingsObj[config.keyname] = parseValue(
          config.value,
          config.type || "array"
        );
        if (config.type === "array") {
          newItemsObj[config.keyname] = "";
        }
      });

      setSettings(settingsObj);
      setOriginalSettings(JSON.parse(JSON.stringify(settingsObj)));
      setNewItems(newItemsObj);
    }
  }, [configs]);

  const hasChanges = () => {
    return JSON.stringify(settings) !== JSON.stringify(originalSettings);
  };

  const getConfigId = (keyname) => {
    const config = configs?.find((c) => c.keyname === keyname);
    return config?.id;
  };

  const getConfigType = (keyname) => {
    const config = configs?.find((c) => c.keyname === keyname);
    return config?.type || "array";
  };

  // Array field handlers
  const addItem = (field) => {
    if (!isEditing) return;
    const value = newItems[field]?.trim();
    if (value && !settings[field]?.includes(value)) {
      setSettings({
        ...settings,
        [field]: [...(settings[field] || []), value],
      });
      setNewItems({ ...newItems, [field]: "" });
    }
  };

  const removeItem = (field, index) => {
    if (!isEditing) return;
    setSettings({
      ...settings,
      [field]: settings[field].filter((_, i) => i !== index),
    });
  };

  const handleInputChange = (field, value) => {
    if (!isEditing) return;
    setNewItems({ ...newItems, [field]: value });
  };

  const handleKeyPress = (e, field) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem(field);
    }
  };

  // Simple field handlers
  const updateSetting = (field, value) => {
    if (!isEditing) return;
    setSettings({ ...settings, [field]: value });
  };

  // Break handlers
  const addBreak = (field) => {
    if (!isEditing) return;
    setSettings({
      ...settings,
      [field]: [
        ...(settings[field] || []),
        { afterPeriod: 1, duration: 15, type: "SHORT_BREAK", label: "Break" },
      ],
    });
  };

  const updateBreak = (field, index, key, value) => {
    if (!isEditing) return;
    const newBreaks = [...settings[field]];
    newBreaks[index] = { ...newBreaks[index], [key]: value };
    setSettings({ ...settings, [field]: newBreaks });
  };

  const removeBreak = (field, index) => {
    if (!isEditing) return;
    setSettings({
      ...settings,
      [field]: settings[field].filter((_, i) => i !== index),
    });
  };

  // Weekday handlers
  const toggleWeekday = (field, day) => {
    if (!isEditing) return;
    const current = settings[field] || [];
    if (current.includes(day)) {
      setSettings({ ...settings, [field]: current.filter((d) => d !== day) });
    } else {
      setSettings({ ...settings, [field]: [...current, day] });
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setSettings(JSON.parse(JSON.stringify(originalSettings)));
    setIsEditing(false);
  };

  const handleSaveClick = () => {
    if (!hasChanges()) return;
    setShowConfirmModal(true);
  };

  const confirmSave = async () => {
    setShowConfirmModal(false);

    try {
      const promises = Object.entries(settings).map(
        ([keyname, internalValue]) => {
          const configId = getConfigId(keyname);
          const configType = getConfigType(keyname);
          const value = serializeValue(internalValue, configType);

          if (configId) {
            return updateConfigMutation.mutateAsync({
              id: configId,
              payload: { keyname, value },
            });
          } else {
            return addConfigMutation.mutateAsync({ keyname, value });
          }
        }
      );

      await Promise.all(promises);
      setOriginalSettings(JSON.parse(JSON.stringify(settings)));
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  // Render functions for different field types
  const renderTimeField = (field, label) => {
    return (
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
          <p className="text-xs text-gray-500 mt-0.5">School start time</p>
        </div>
        <input
          type="time"
          value={settings[field] || ""}
          onChange={(e) => updateSetting(field, e.target.value)}
          disabled={!isEditing}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all disabled:bg-gray-50 disabled:text-gray-500"
        />
      </div>
    );
  };

  const renderNumberField = (field, label, min, max, unit) => {
    return (
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure {label.toLowerCase()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={settings[field] || ""}
            onChange={(e) => updateSetting(field, e.target.value)}
            disabled={!isEditing}
            min={min}
            max={max}
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all disabled:bg-gray-50 disabled:text-gray-500"
          />
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
      </div>
    );
  };

  const renderWeekdaysField = (field, label) => {
    const days = [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "SATURDAY",
      "SUNDAY",
    ];

    return (
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
          <p className="text-xs text-gray-500 mt-0.5">Select working days</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {days.map((day) => (
            <label
              key={day}
              className={`flex items-center gap-2 px-3 py-2 border rounded-md cursor-pointer transition-all text-sm ${
                (settings[field] || []).includes(day)
                  ? "bg-purple-50 border-purple-500 text-purple-700"
                  : "border-gray-300 hover:bg-gray-50"
              } ${!isEditing ? "cursor-not-allowed opacity-60" : ""}`}
            >
              <input
                type="checkbox"
                checked={(settings[field] || []).includes(day)}
                onChange={() => toggleWeekday(field, day)}
                disabled={!isEditing}
                className="rounded w-4 h-4"
              />
              <span className="font-medium">{day.slice(0, 3)}</span>
            </label>
          ))}
        </div>
      </div>
    );
  };

  const renderBreaksField = (field, label) => {
    return (
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4 col-span-1 sm:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Configure break times during the day
            </p>
          </div>
          {isEditing && (
            <button
              onClick={() => addBreak(field)}
              className="px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1.5 text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Break
            </button>
          )}
        </div>

        <div className="space-y-3">
          {!settings[field] || settings[field].length === 0 ? (
            <p className="text-gray-400 text-sm italic">No breaks configured</p>
          ) : (
            settings[field].map((brk, index) => (
              <div
                key={index}
                className="p-3 border border-gray-200 rounded-md bg-gray-50"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      After Period
                    </label>
                    <input
                      type="number"
                      value={brk.afterPeriod}
                      onChange={(e) =>
                        updateBreak(
                          field,
                          index,
                          "afterPeriod",
                          parseInt(e.target.value)
                        )
                      }
                      disabled={!isEditing}
                      min="1"
                      className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 outline-none disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Duration (min)
                    </label>
                    <input
                      type="number"
                      value={brk.duration}
                      onChange={(e) =>
                        updateBreak(
                          field,
                          index,
                          "duration",
                          parseInt(e.target.value)
                        )
                      }
                      disabled={!isEditing}
                      min="5"
                      className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 outline-none disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select
                      value={brk.type}
                      onChange={(e) =>
                        updateBreak(field, index, "type", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 outline-none disabled:bg-gray-100"
                    >
                      <option value="SHORT_BREAK">Short Break</option>
                      <option value="LUNCH_BREAK">Lunch Break</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Label
                    </label>
                    <div className="flex gap-2 ">
                      <input
                        type="text"
                        value={brk.label || ""}
                        onChange={(e) =>
                          updateBreak(field, index, "label", e.target.value)
                        }
                        disabled={!isEditing}
                        className="md:w-fit w-36 px-2  py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500  disabled:bg-gray-100"
                      />
                      {isEditing && (
                        <button
                          onClick={() => removeBreak(field, index)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderArrayField = (field, label, placeholder) => {
    return (
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage {label.toLowerCase()} for your school
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5 min-h-[32px]">
            {!settings[field] || settings[field].length === 0 ? (
              <p className="text-gray-400 text-xs italic">No items added yet</p>
            ) : (
              settings[field].map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 px-2.5 py-1 rounded border border-purple-200 text-sm"
                >
                  <span className="font-medium">{item}</span>
                  {isEditing && (
                    <button
                      onClick={() => removeItem(field, index)}
                      className="hover:bg-purple-100 rounded p-0.5 transition-colors"
                      aria-label={`Remove ${item}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>

          {isEditing && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newItems[field] || ""}
                onChange={(e) => handleInputChange(field, e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, field)}
                placeholder={placeholder}
                className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
              />
              <button
                onClick={() => addItem(field)}
                className="px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1.5 font-medium text-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Main render function that routes to the correct field renderer
  const renderField = (config) => {
    const type = config.type || "array";
    const field = config.keyname;
    const label = config.keyname
      .replace(/([A-Z])/g, " $1")
      .trim()
      .replace(/^./, (str) => str.toUpperCase());

    switch (type) {
      case "time":
        return renderTimeField(field, label);
      case "number":
        if (field === "periodsPerDay") {
          return renderNumberField(field, label, 1, 12, "periods");
        } else if (field === "periodDuration") {
          return renderNumberField(field, label, 15, 120, "minutes");
        }
        return renderNumberField(field, label, 0, 999, "");
      case "weekdays":
        return renderWeekdaysField(field, "Working Days");
      case "breaks":
        return renderBreaksField(field, "Break Schedule");
      case "array":
      default:
        return renderArrayField(
          field,
          label,
          `Enter ${field.toLowerCase()} value`
        );
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p className="text-base font-semibold">Error loading settings</p>
          <p className="text-xs mt-1">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-3 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-purple-600 rounded">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-900">School Settings</p>
          </div>
          <div className="flex gap-2">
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
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors flex items-center gap-1.5 font-medium text-sm"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSaveClick}
                  disabled={
                    !hasChanges() ||
                    updateConfigMutation.isPending ||
                    addConfigMutation.isPending
                  }
                  className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                    hasChanges()
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  {updateConfigMutation.isPending || addConfigMutation.isPending
                    ? "Saving..."
                    : "Save"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Settings Fields */}
        <div className="grid grid-cols-2 gap-3">
          {configs?.map((config) => (
            <div
              key={config.id}
              className={config.type === "breaks" ? "col-span-2" : ""}
            >
              {renderField(config)}
            </div>
          ))}

          {(!configs || configs.length === 0) && (
            <div className="col-span-2 text-center py-12 text-gray-500">
              <p className="text-sm">No configuration fields available yet.</p>
              <p className="text-xs mt-1">
                Contact your administrator to set up configuration fields.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-5 max-w-md w-full mx-4">
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Confirm Changes
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Do you wish to confirm the changes in the settings? This action
              will update the configuration for the entire school.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmSave}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm font-medium"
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
