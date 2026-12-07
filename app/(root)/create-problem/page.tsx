import { PageHeader } from '@/modules/home/components/page-header';
import CreateProblemForm from '@/modules/problems/components/create-problem-form';
import { getDbUser } from '@/lib/auth'
import React from 'react'

const CreateProblemPage = async () => {
    const user = await getDbUser();
    return (
        <section>
            <PageHeader
                eyebrow="Admin"
                title="Create a problem"
                description={`Welcome${user?.firstName ? `, ${user.firstName}` : ''}. Every reference solution is run against its test cases before the problem is saved.`}
            />
            <CreateProblemForm />
        </section>
    )
}

export default CreateProblemPage