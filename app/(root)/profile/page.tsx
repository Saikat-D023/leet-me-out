import { getCurrentUserData } from "@/modules/auth/actions";
import PlaylistsSection from "@/modules/profile/components/playlist-section";
import ProfileStats from "@/modules/profile/components/profile-stats";
import SolvedProblems from "@/modules/profile/components/solved-problems";
import SubmissionsHistory from "@/modules/profile/components/submission-history";
import UserInfoCard from "@/modules/profile/components/user-info-card";
import { PageHeader } from "@/modules/home/components/page-header";
import React from "react";

const ProfilePage = async () => {
    const profileData = await getCurrentUserData();

    if (!profileData || !("submissions" in profileData)) {
        return (
            <div className="flex items-center justify-center py-24">
                <p className="text-destructive">Could not load your profile.</p>
            </div>
        );
    }

    return (
        <div>
            <PageHeader eyebrow="Profile" title="Your progress" description="Submissions, solved problems and playlists, all in one place." />
            <div className="space-y-8">
                <UserInfoCard userData={profileData} />

                <ProfileStats
                    submissions={profileData.submissions}
                    solvedCount={profileData.solvedProblems.length}
                    playlistCount={profileData.playlists.length}
                />

                <SubmissionsHistory submissions={profileData.submissions} />

                <div className="grid gap-8 lg:grid-cols-2">
                    <SolvedProblems solvedProblems={profileData.solvedProblems} />
                    <PlaylistsSection playlists={profileData.playlists} />
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
