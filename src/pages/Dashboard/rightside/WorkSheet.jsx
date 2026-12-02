/* eslint-disable react/prop-types */
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { useContext, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { FiClipboard, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import useAuth from "../../../hooks/UseAuth";
import useSecureAxios from "../../../hooks/useSecureAxios";
import { taskContext } from "../Dashboard";
import DashHeader from "../../../component/ui/DashHeader";
import DataTable from "../../../component/ui/DataTable";
import Modal, { ConfirmDialog } from "../../../component/ui/Modal";
import Button from "../../../component/ui/Button";
import EmptyState from "../../../component/ui/EmptyState";
import { Field, Input, Select, controlClasses } from "../../../component/ui/Field";
import { Reveal } from "../../../component/ui/Motion";

const TASKS = ['Sales', 'Support', 'Content', 'Paper-work'];

// One work entry covers a single day, so hours must be between 0 and 24
const hoursError = (value) => {
  const n = Number(value);
  if (!value || !(n > 0)) return 'Enter the hours you worked.';
  if (n > 24) return 'A work entry can’t be more than 24 hours.';
  return null;
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

const isThisMonth = (date) => {
  const d = new Date(date), now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};

const HoursPill = ({ hours }) => (
  <span className="num rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 dark:bg-amber-700/30 dark:text-amber-300">{hours} h</span>
);

const IconButton = ({ label, onClick, danger, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-all duration-200 hover:-translate-y-0.5 ${danger
      ? 'hover:bg-danger-50 hover:text-danger-600 dark:hover:bg-red-900/30 dark:hover:text-red-300'
      : 'hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-ink-800 dark:hover:text-brand-200'}`}
  >
    {children}
  </button>
);

const WorkSheet = () => {
  const { user, } = useAuth();
  const secureAxios = useSecureAxios()
  const { setWorkseetUpdate } = useContext(taskContext)
  const queryClient = useQueryClient()

  const { data: tasks = [], refetch, isLoading } = useQuery({
    queryKey: ['tasks', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await secureAxios.get(`/work-sheet/${user?.email}`);
      return res.data;
    },
  });

  const [formData, setFormData] = useState({ task: 'Sales', hoursWorked: '', date: new Date() });
  const [adding, setAdding] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Something changed: refresh this list and let HR's Progress page know
  const afterChange = () => {
    queryClient.invalidateQueries({ queryKey: ['employee-Task'] })
    refetch()
    setWorkseetUpdate(true)
  }

  // Add a task
  const handleAddTask = async (e) => {
    e.preventDefault()
    const addError = hoursError(formData.hoursWorked);
    if (addError) return toast.error(addError);

    const newTask = { ...formData, id: Date.now(), email: user?.email, name: user?.displayName };
    setAdding(true)
    try {
      const res = await secureAxios.post('/work-sheet', newTask)
      if (res.data?.insertedId) {
        afterChange()
        toast.success('Task added')
        setFormData({ task: 'Sales', hoursWorked: '', date: new Date() });
      }
    } catch {
      toast.error('The task wasn’t added. Try again.')
    } finally {
      setAdding(false)
    }
  };

  // Save edits from the modal
  const handleUpdateTask = async (e) => {
    e.preventDefault()
    const editError = hoursError(editingTask.hoursWorked);
    if (editError) return toast.error(editError);
    setSaving(true)
    try {
      const res = await secureAxios.patch(`/work-sheet/${editingTask._id}`, editingTask)
      if (res.data.modifiedCount) {
        afterChange()
        toast.success('Task updated')
      }
      setEditingTask(null)
    } catch {
      toast.error('Your changes weren’t saved. Try again.')
    } finally {
      setSaving(false)
    }
  };

  // Delete after confirmation
  const handleDeleteTask = async () => {
    setDeleting(true)
    try {
      const res = await secureAxios.delete(`/work-sheet/${deleteId}`)
      if (res.data.deletedCount) {
        afterChange()
        toast.success('Task deleted')
      }
      setDeleteId(null)
    } catch {
      toast.error('The task wasn’t deleted. Try again.')
    } finally {
      setDeleting(false)
    }
  };

  const sorted = [...tasks].sort((a, b) => new Date(b.date) - new Date(a.date));
  const monthTasks = tasks.filter(t => isThisMonth(t.date));
  const monthHours = monthTasks.reduce((s, t) => s + (parseFloat(t.hoursWorked) || 0), 0);

  const actions = (task) => (
    <div className="flex justify-end gap-1">
      <IconButton label={`Edit ${task.task} on ${formatDate(task.date)}`} onClick={() => setEditingTask(task)}>
        <FiEdit2 className="h-4 w-4" />
      </IconButton>
      <IconButton danger label={`Delete ${task.task} on ${formatDate(task.date)}`} onClick={() => setDeleteId(task._id)}>
        <FiTrash2 className="h-4 w-4" />
      </IconButton>
    </div>
  );

  const columns = [
    { id: 'task', header: 'Task', cell: t => <span className="font-medium text-ink-800 dark:text-white">{t.task}</span> },
    { id: 'date', header: 'Date', cell: t => <span className="num">{formatDate(t.date)}</span> },
    { id: 'hours', header: 'Hours', align: 'right', cell: t => <HoursPill hours={t.hoursWorked} /> },
    { id: 'actions', header: <span className="sr-only">Actions</span>, align: 'right', cell: actions },
  ];

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Employee Management || WorkSheet</title>
      </Helmet>

      <DashHeader
        title="Work sheet"
        description="Log each task with the hours you worked. HR sees new entries in Progress right away."
        actions={
          <p className="text-sm text-ink-500 dark:text-ink-300">
            This month: <span className="num font-semibold text-ink-800 dark:text-white">{monthHours} h</span> across {monthTasks.length} {monthTasks.length === 1 ? 'entry' : 'entries'}
          </p>
        }
      />

      {/* Add task */}
      <Reveal>
        <form
          onSubmit={handleAddTask}
          className="grid gap-4 rounded-2xl border border-line bg-white p-5 dark:border-line-dark dark:bg-ink-900 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_auto] lg:items-end"
        >
          <Field id="task" label="Task">
            <Select id="task" name="task" value={formData.task} onChange={handleInputChange}>
              {TASKS.map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </Field>
          <Field id="hoursWorked" label="Hours worked">
            <Input id="hoursWorked" type="number" name="hoursWorked" min="0" max="24" step="0.5" inputMode="decimal" placeholder="e.g. 6" value={formData.hoursWorked} onChange={handleInputChange} />
          </Field>
          <Field id="date" label="Date">
            <DatePicker id="date" selected={formData.date} onChange={(date) => setFormData({ ...formData, date })} className={controlClasses} dateFormat="MMM d, yyyy" />
          </Field>
          <Button type="submit" loading={adding} className="h-[42px] sm:col-span-2 lg:col-span-1">
            <FiPlus className="h-4 w-4" aria-hidden="true" /> Add task
          </Button>
        </form>
      </Reveal>

      {/* Entries */}
      <section aria-labelledby="entries-title" className="space-y-4">
        <h2 id="entries-title" className="font-sans text-base font-semibold">Your entries</h2>
        <DataTable
          caption="Your work entries"
          columns={columns}
          data={sorted}
          getRowId={t => t._id || String(t.id)}
          loading={isLoading}
          empty={<EmptyState icon={FiClipboard} title="No hours logged yet" description="Add your first task above. It appears here and in HR’s Progress page." />}
          mobileCard={t => (
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-ink-800 dark:text-white">{t.task}</p>
                <p className="num mt-0.5 text-sm text-ink-400">{formatDate(t.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <HoursPill hours={t.hoursWorked} />
                {actions(t)}
              </div>
            </div>
          )}
        />
      </section>

      {/* Edit modal */}
      <Modal
        open={!!editingTask}
        onClose={() => !saving && setEditingTask(null)}
        title="Edit task"
        description="Change the task, hours or date for this entry."
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingTask(null)} disabled={saving}>Cancel</Button>
            <Button type="submit" form="edit-task" loading={saving}>Save changes</Button>
          </>
        }
      >
        {editingTask && (
          <form id="edit-task" onSubmit={handleUpdateTask} className="space-y-4">
            <Field id="edit-task-type" label="Task">
              <Select id="edit-task-type" value={editingTask.task} onChange={(e) => setEditingTask({ ...editingTask, task: e.target.value })}>
                {TASKS.map(t => <option key={t} value={t}>{t}</option>)}
              </Select>
            </Field>
            <Field id="edit-hours" label="Hours worked">
              <Input id="edit-hours" type="number" min="0" max="24" step="0.5" inputMode="decimal" value={editingTask.hoursWorked} onChange={(e) => setEditingTask({ ...editingTask, hoursWorked: e.target.value })} />
            </Field>
            <Field id="edit-date" label="Date">
              <DatePicker id="edit-date" selected={new Date(editingTask.date)} onChange={(date) => setEditingTask({ ...editingTask, date })} className={controlClasses} dateFormat="MMM d, yyyy" />
            </Field>
          </form>
        )}
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteTask}
        loading={deleting}
        title="Delete this task?"
        message="The entry and its hours are removed from your work sheet and from HR’s Progress page. This can’t be undone."
        confirmLabel="Delete task"
      />
    </div>
  );
};

export default WorkSheet;
