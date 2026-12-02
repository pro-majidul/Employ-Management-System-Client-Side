/* eslint-disable react/prop-types */
import { Stagger, StaggerItem } from "./Motion";

/** Title row at the top of each dashboard page, with optional actions on the right. */
const DashHeader = ({ title, description, actions }) => (
    <Stagger onMount stagger={0.08} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
            <StaggerItem as="h1" className="text-2xl font-bold md:text-3xl">{title}</StaggerItem>
            {description && (
                <StaggerItem as="p" className="mt-1.5 max-w-2xl text-ink-500 dark:text-ink-300">{description}</StaggerItem>
            )}
        </div>
        {actions && <StaggerItem className="shrink-0">{actions}</StaggerItem>}
    </Stagger>
);

export default DashHeader;
