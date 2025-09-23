import { DustbinDetailPage } from '@/components/dustbin-detail-page';
import { dustbins, complaintsData } from '@/lib/mock-data';

export default function DustbinDetailsPage({ params }: { params: { id: string } }) {
    const dustbin = dustbins.find(d => d.id === params.id);
    const complaints = complaintsData.filter(c => c.dustbinId === params.id);

    if (!dustbin) {
        return (
            <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
                <p>Dustbin not found.</p>
            </div>
        );
    }

    return <DustbinDetailPage dustbin={dustbin} initialComplaints={complaints} />;
}
