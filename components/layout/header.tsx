import ProfileButton from "../component/profile-button";
import PageContainer from "../display/page-container";

export default function Header() {
    return (
        <header className="p-4 border-b">
            <PageContainer>
                <div className="flex items-center justify-between w-full">
                    <div>
                        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-blue-600">
                            BEN Portfolio
                        </h1>
                    </div>
                    <div>Menu</div>
                    <div className="flex items-center">
                        <ProfileButton />
                    </div>
                </div>
            </PageContainer>
        </header>
    )
}
