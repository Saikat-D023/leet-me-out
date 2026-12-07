import { getAllProblems } from '@/modules/problems/actions';
import ProblemsTable from '@/modules/problems/components/problem-table';
import { getDbUser } from "@/lib/auth";

const ProblemsPage = async () => {
    const dbUser = await getDbUser();

    const { data: problems, error } = await getAllProblems();

    if (error) {
        return (
            <div className="flex items-center justify-center py-24">
                <p className="text-destructive">Error loading problems: {error}</p>
            </div>
        );
    }

    return (
        <ProblemsTable problems={problems ?? []} user={dbUser && { id: dbUser.id, role: dbUser.role }} />
    );
}

export default ProblemsPage