// Route servant le fichier app-ads.txt pour AdMob.
// Le contenu déclare que google.com (AdMob) est autorisé à vendre l'inventaire
// publicitaire des applications mobiles dont nous sommes l'éditeur officiel.
export async function GET() {
	return new Response("google.com, pub-8184952159796593, DIRECT, f08c47fec0942fa0\n", {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=86400",
		},
	})
}
