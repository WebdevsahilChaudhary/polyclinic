
import ChatWidget from "@/components/chat-widget";

export default function AskRajaPage() {
    return (
        <div className="bg-background py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Ask Dr. Raja</h1>
                    <p className="text-lg text-muted-foreground">
                        Have a question? Our AI assistant can help you with information about our services, insurance, and more. Please note, the AI cannot provide medical advice.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                   <ChatWidget isPageSection={true} />
                </div>
            </div>
        </div>
    );
}
