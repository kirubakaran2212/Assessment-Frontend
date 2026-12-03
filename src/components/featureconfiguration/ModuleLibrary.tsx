import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import {
  fetchPlatformModules,
  createPlatformModule,
  updatePlatformModule,
  toggleModuleStatus,
  deletePlatformModule,
  type PlatformModuleItem,
} from "../../features/modules/moduleSlice";
import {
  Search,
  Plus,
  Layers,
  CheckCircle2,
  XCircle,
  Edit2,
  Trash2,
  RefreshCw,
  Power,
  X,
  Package,
  Boxes,
} from "lucide-react";
import { toast } from "react-toastify";

export default function ModuleLibrary() {
  const dispatch = useDispatch<AppDispatch>();
  const { items: modules, loading } = useSelector(
    (state: RootState) => state.modules
  );

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<PlatformModuleItem | null>(null);

  // Form State
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);

  const loadModules = () => {
    dispatch(fetchPlatformModules());
  };

  useEffect(() => {
    loadModules();
  }, [dispatch]);

  const filteredModules = modules.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditingModule(null);
    setCode("");
    setName("");
    setDescription("");
    setDisplayOrder(modules.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (m: PlatformModuleItem) => {
    setEditingModule(m);
    setCode(m.code);
    setName(m.name);
    setDescription(m.description || "");
    setDisplayOrder(m.display_order || 1);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) {
      toast.error("Module Code and Name are required");
      return;
    }

    try {
      if (editingModule) {
        await dispatch(
          updatePlatformModule({
            moduleId: editingModule.id,
            data: { name, description, display_order: Number(displayOrder) },
          })
        ).unwrap();
        toast.success("Module updated successfully");
      } else {
        await dispatch(
          createPlatformModule({
            code: code.toUpperCase().replace(/\s+/g, "_"),
            name,
            description,
            display_order: Number(displayOrder),
            is_active: true,
          })
        ).unwrap();
        toast.success("Module registered successfully");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err || "Operation failed");
    }
  };

  const handleToggle = async (m: PlatformModuleItem) => {
    const nextStatus = !m.is_active;
    try {
      await dispatch(
        toggleModuleStatus({ moduleId: m.id, isActive: nextStatus })
      ).unwrap();
      toast.success(`Module ${m.name} is now ${nextStatus ? "Enabled" : "Disabled"}`);
    } catch (err: any) {
      toast.error(err || "Failed to toggle status");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to deactivate and remove this module?")) {
      try {
        await dispatch(deletePlatformModule(id)).unwrap();
        toast.success("Module deleted successfully");
      } catch (err: any) {
        toast.error(err || "Failed to delete module");
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search platform modules..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-red-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={loadModules}
            disabled={loading}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
          </button>

          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-xs cursor-pointer"
          >
            <Plus size={14} /> Register Module
          </button>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {filteredModules.map((m) => (
          <div
            key={m.id}
            className={`bg-white rounded-xl border p-4 flex flex-col justify-between transition ${
              m.is_active
                ? "border-slate-200/90 shadow-xs hover:border-slate-300"
                : "border-slate-200 bg-slate-50/50 opacity-75"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">
                  {m.code}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleToggle(m)}
                    className={`p-1 rounded transition ${
                      m.is_active
                        ? "text-emerald-600 hover:bg-emerald-50"
                        : "text-slate-400 hover:bg-slate-200"
                    }`}
                    title={m.is_active ? "Disable Module" : "Enable Module"}
                  >
                    <Power size={13} />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(m)}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded"
                    title="Edit Module"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="p-1 text-slate-400 hover:text-red-600 rounded"
                    title="Delete Module"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-900 mt-2">{m.name}</h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {m.description || "Platform functional module enabling core domain operations."}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>Order: #{m.display_order || 1}</span>
              <span
                className={`px-2 py-0.5 rounded-full font-semibold ${
                  m.is_active
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-500 border border-slate-200"
                }`}
              >
                {m.is_active ? "Active" : "Disabled"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create/Edit Module */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/60">
              <h3 className="text-sm font-bold text-slate-900">
                {editingModule ? "Edit Platform Module" : "Register Platform Module"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Module Code</label>
                <input
                  type="text"
                  required
                  disabled={!!editingModule}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. PERFORMANCE_MANAGEMENT"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none uppercase font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Display Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Performance & Goals"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Display Order</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Functional description and capabilities"
                  className="w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md transition shadow-xs cursor-pointer"
                >
                  {editingModule ? "Save Changes" : "Register Module"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}