import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiAlertCircle, FiUsers } from "react-icons/fi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import usePublicAxios from "./../../hooks/usePublicAxios";
import { Container, PageHeader } from "../../component/ui/Section";
import { Select } from "../../component/ui/Field";
import { Stagger, StaggerItem } from "../../component/ui/Motion";
import Badge from "../../component/ui/Badge";
import Avatar from "../../component/ui/Avatar";
import EmptyState from "../../component/ui/EmptyState";
import { formatCurrency } from "../../component/ui/format";

const roleTone = { employee: "amber", hr: "brand", admin: "neutral" };
const roleLabel = (role = "") => (role.toLowerCase() === "hr" ? "HR" : role.charAt(0).toUpperCase() + role.slice(1).toLowerCase());

/** Grey placeholder cards while users load */
const SkeletonGrid = () => (
  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
    {Array.from({ length: 6 }).map((_, i) => (
      <li key={i} className="animate-pulse rounded-2xl border border-line bg-white p-6 dark:border-line-dark dark:bg-ink-900">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-ink-100 dark:bg-ink-800" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 rounded bg-ink-100 dark:bg-ink-800" />
            <div className="h-3 w-1/2 rounded bg-ink-100 dark:bg-ink-800" />
          </div>
        </div>
        <div className="mt-6 h-3 w-3/4 rounded bg-ink-100 dark:bg-ink-800" />
        <div className="mt-6 h-6 w-1/3 rounded bg-ink-100 dark:bg-ink-800" />
      </li>
    ))}
  </ul>
);

const AllUsers = () => {
  const publicAxios = usePublicAxios();
  const [info, setInfo] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await publicAxios.get("/users");
        setInfo(Array.isArray(result.data) ? result.data : []);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    };
    fetchUsers();
  }, [publicAxios]);

  const sortedUsers = [...info].sort((a, b) => {
    return sortOrder === "asc" ? a.salary - b.salary : b.salary - a.salary;
  });

  return (
    <>
      <Helmet>
        <title>Employee Management || All Employees</title>
      </Helmet>

      <PageHeader
        title="All employees"
        description={status === "ready" ? `${info.length} people across every role.` : "Everyone in your organization, with their role and salary."}
      >
        <div className="w-full sm:w-64">
          <label htmlFor="sort" className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Sort by salary</label>
          <Select id="sort" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Lowest first</option>
            <option value="desc">Highest first</option>
          </Select>
        </div>
      </PageHeader>

      <Container className="py-12 md:py-16">
        {status === "loading" && <SkeletonGrid />}

        {status === "error" && (
          <EmptyState
            icon={FiAlertCircle}
            tone="danger"
            title="Employees couldn’t be loaded"
            description="The server didn’t respond. Refresh the page to try again."
          />
        )}

        {status === "ready" && info.length === 0 && (
          <EmptyState icon={FiUsers} title="No employees yet" description="People appear here after they create an account." />
        )}

        {status === "ready" && info.length > 0 && (
          // key re-runs the stagger when the sort order changes
          <Stagger key={sortOrder} as="ul" stagger={0.04} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedUsers.map((user) => (
              <StaggerItem
                as="li"
                key={user._id}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_24px_48px_-32px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700"
              >
                <div className="flex items-center gap-4">
                  <Avatar
                    src={user.image}
                    name={user.name}
                    className="h-14 w-14 text-base ring-4 ring-ink-50 transition-all duration-300 group-hover:ring-brand-100 dark:ring-ink-800 dark:group-hover:ring-brand-900"
                  />
                  <div className="min-w-0">
                    <h2 className="flex items-center gap-1.5 truncate font-sans text-lg font-semibold">
                      <span className="truncate">{user.name}</span>
                      {user.isVerified && (
                        <RiVerifiedBadgeFill className="h-4 w-4 shrink-0 text-success-600" aria-label="Verified" />
                      )}
                    </h2>
                    <p className="truncate text-ink-500 dark:text-ink-300">{user.designation}</p>
                  </div>
                </div>

                <p className="mt-5 truncate text-sm text-ink-400">{user.email}</p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-5 dark:border-line-dark">
                  <p className="num font-display text-xl font-bold text-ink-800 dark:text-white">
                    {formatCurrency(user.salary)}
                    <span className="ml-1 font-sans text-sm font-normal text-ink-400">/ month</span>
                  </p>
                  {user.role && (
                    <Badge tone={roleTone[user.role.toLowerCase()] || "neutral"}>{roleLabel(user.role)}</Badge>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </Container>
    </>
  );
};

export default AllUsers;
