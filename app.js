const supabase = window.supabase.createClient("https://gglltmvtzrmonfwsgsgb.supabase.co/rest/v1/", "sb_publishable_ikEDWbUZQ1iI2cD6ux1fgQ_z85UYaLo");

let currentView = 'dashboard';
let members = [];
let products = [];

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    showView('dashboard');
    loadData();
});

async function loadData() {
    // Simulation de chargement de données (Fallback local si Supabase n'est pas configuré)
    members = [
        { id: 1, member_number: 'COOP-001', full_name: 'Koffi Kouadio', status: 'active', plot_size: 5.2, contributions_status: 'up_to_date' },
        { id: 2, member_number: 'COOP-002', full_name: 'Awa Traoré', status: 'active', plot_size: 3.8, contributions_status: 'late' },
        { id: 3, member_number: 'COOP-003', full_name: 'Moussa Koné', status: 'suspended', plot_size: 12.0, contributions_status: 'up_to_date' }
    ];

    products = [
        { id: 1, name: 'Fèves de Cacao Grade 1', category: 'Cacao', stock_tons: 45, price_fob: 2400, quality_grade: 'A', image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=300' },
        { id: 2, name: 'Noix de Cajou Brutes', category: 'Anacarde', stock_tons: 120, price_fob: 850, quality_grade: 'Standard', image: 'https://images.unsplash.com/photo-1509911595703-f145ee62a536?auto=format&fit=crop&w=300' }
    ];

    renderCurrentView();
}

function showView(view) {
    currentView = view;
    const titles = {
        dashboard: 'Tableau de Bord',
        members: 'Registre des Membres',
        meetings: 'Assemblées Générales & CA',
        marketplace: 'Marketplace B2B',
        profile: 'Mon Profil'
    };
    document.getElementById('viewTitle').innerText = titles[view];
    
    // Update sidebar active state
    document.querySelectorAll('.sidebar-link').forEach(btn => {
        btn.classList.remove('active');
        if(btn.getAttribute('onclick').includes(view)) btn.classList.add('active');
    });

    renderCurrentView();
}

function renderCurrentView() {
    const container = document.getElementById('viewContent');
    
    switch(currentView) {
        case 'dashboard':
            container.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <p class="text-slate-500 text-sm">Membres Actifs</p>
                        <h3 class="text-3xl font-bold text-emerald-700">1,248</h3>
                    </div>
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <p class="text-slate-500 text-sm">Stock Cacao (T)</p>
                        <h3 class="text-3xl font-bold text-emerald-700">450.5</h3>
                    </div>
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <p class="text-slate-500 text-sm">Commandes en cours</p>
                        <h3 class="text-3xl font-bold text-emerald-700">12</h3>
                    </div>
                </div>
                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 class="font-bold mb-4">Activités Récentes</h3>
                    <ul class="space-y-4">
                        <li class="flex items-center gap-4 text-sm">
                            <span class="w-2 h-2 bg-emerald-500 rounded-full"></span>
                            <span>Nouvelle AG programmée pour le 15 Octobre</span>
                            <span class="ml-auto text-slate-400">Il y a 2h</span>
                        </li>
                        <li class="flex items-center gap-4 text-sm">
                            <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
                            <span>Demande de cotation reçue de "Global Choco Ltd"</span>
                            <span class="ml-auto text-slate-400">Il y a 5h</span>
                        </li>
                    </ul>
                </div>
            `;
            break;

        case 'members':
            container.innerHTML = `
                <div class="flex justify-between mb-6">
                    <div class="relative w-64">
                        <i data-lucide="search" class="absolute left-3 top-2.5 text-slate-400 w-4 h-4"></i>
                        <input type="text" placeholder="Rechercher un membre..." class="pl-10 pr-4 py-2 border rounded-lg w-full">
                    </div>
                    <button onclick="alert('Ajout membre')" class="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                        <i data-lucide="plus-circle"></i> Nouveau Membre
                    </button>
                </div>
                <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table class="w-full text-left">
                        <thead class="bg-slate-50 border-b">
                            <tr>
                                <th class="p-4 font-semibold">N° Membre</th>
                                <th class="p-4 font-semibold">Nom Complet</th>
                                <th class="p-4 font-semibold">Statut</th>
                                <th class="p-4 font-semibold">Parcelle (Ha)</th>
                                <th class="p-4 font-semibold">Cotisations</th>
                                <th class="p-4 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${members.map(m => `
                                <tr class="border-b hover:bg-slate-50">
                                    <td class="p-4 font-mono text-xs">${m.member_number}</td>
                                    <td class="p-4">${m.full_name}</td>
                                    <td class="p-4">
                                        <span class="px-2 py-1 rounded-full text-xs font-bold ${m.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
                                            ${m.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td class="p-4">${m.plot_size}</td>
                                    <td class="p-4">
                                        <span class="text-xs ${m.contributions_status === 'up_to_date' ? 'text-emerald-600' : 'text-orange-600'}">
                                            ${m.contributions_status === 'up_to_date' ? 'À jour' : 'En retard'}
                                        </span>
                                    </td>
                                    <td class="p-4">
                                        <button class="text-emerald-600 hover:underline">Détails</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
            break;

        case 'marketplace':
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <h3 class="text-lg font-bold mb-4">Catalogue des Stocks Disponibles</h3>
                        <div class="grid grid-cols-1 gap-4">
                            ${products.map(p => `
                                <div class="bg-white p-4 rounded-xl shadow-sm border flex gap-4">
                                    <img src="${p.image}" class="w-24 h-24 rounded-lg object-cover">
                                    <div class="flex-1">
                                        <div class="flex justify-between">
                                            <h4 class="font-bold">${p.name}</h4>
                                            <span class="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded">${p.category}</span>
                                        </div>
                                        <p class="text-sm text-slate-500">Qualité: ${p.quality_grade} | Stock: ${p.stock_tons}T</p>
                                        <div class="mt-2 flex justify-between items-center">
                                            <span class="text-lg font-bold text-emerald-700">$${p.price_fob}/T (FOB)</span>
                                            <button onclick="openQuoteModal('${p.name}')" class="bg-emerald-600 text-white text-xs px-3 py-2 rounded-lg">Demander Cotation</button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="bg-white p-6 rounded-xl shadow-sm border">
                        <h3 class="text-lg font-bold mb-4">Suivi des Négociations</h3>
                        <div class="space-y-4">
                            <div class="p-4 border rounded-lg bg-slate-50">
                                <div class="flex justify-between mb-2">
                                    <span class="font-bold">Global Choco Ltd</span>
                                    <span class="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">En négociation</span>
                                </div>
                                <p class="text-sm">Produit: Cacao Grade 1 | Quantité: 200T</p>
                                <div class="mt-3 flex gap-2">
                                    <button class="text-xs bg-emerald-600 text-white px-3 py-1 rounded">Répondre</button>
                                    <button class="text-xs border px-3 py-1 rounded">Voir Contrat</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;

        case 'meetings':
            container.innerHTML = `
                <div class="bg-white p-8 rounded-xl shadow-sm border">
                    <div class="flex justify-between items-center mb-8">
                        <h3 class="text-xl font-bold">Calendrier Institutionnel</h3>
                        <button class="bg-emerald-600 text-white px-4 py-2 rounded-lg">Programmer AG</button>
                    </div>
                    <div class="space-y-6">
                        <div class="flex gap-6 border-l-4 border-emerald-500 pl-6 py-2">
                            <div class="text-center">
                                <p class="text-2xl font-bold">15</p>
                                <p class="text-xs uppercase text-slate-400">Oct</p>
                            </div>
                            <div>
                                <h4 class="font-bold">Assemblée Générale Ordinaire</h4>
                                <p class="text-sm text-slate-500">Ordre du jour: Bilan financier 2023, Élection du bureau</p>
                                <div class="mt-2 flex gap-4">
                                    <span class="text-xs flex items-center gap-1 text-emerald-600"><i data-lucide="check-circle" class="w-3 h-3"></i> 450 Convoqués</span>
                                    <span class="text-xs flex items-center gap-1 text-slate-400"><i data-lucide="file-text" class="w-3 h-3"></i> Documents prêts</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'profile':
            container.innerHTML = `
                <div class="max-w-2xl bg-white p-8 rounded-xl shadow-sm border">
                    <div class="flex items-center gap-6 mb-8">
                        <div class="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center text-3xl font-bold text-slate-400">JD</div>
                        <div>
                            <h3 class="text-2xl font-bold">Jean Dupont</h3>
                            <p class="text-slate-500">Administrateur Principal</p>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-slate-700">Email</label>
                            <input type="email" value="admin@coopivoire.ci" class="mt-1 block w-full border rounded-md p-2 bg-slate-50" readonly>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700">Téléphone</label>
                            <input type="text" value="+225 0707070707" class="mt-1 block w-full border rounded-md p-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700">Langue de l'interface</label>
                            <select class="mt-1 block w-full border rounded-md p-2">
                                <option>Français</option>
                                <option>Dioula</option>
                                <option>Baoulé</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700">2FA (Sécurité)</label>
                            <div class="mt-2">
                                <label class="inline-flex items-center cursor-pointer">
                                    <input type="checkbox" class="sr-only peer" checked>
                                    <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                                    <span class="ml-3 text-sm font-medium text-gray-900">Activé</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
    }
    lucide.createIcons();
}

function openQuoteModal(productName) {
    const modal = document.getElementById('modal');
    const content = document.getElementById('modalContent');
    modal.classList.remove('hidden');
    content.innerHTML = `
        <h3 class="text-xl font-bold mb-4">Demande de Cotation</h3>
        <p class="text-sm text-slate-500 mb-4">Produit: <strong>${productName}</strong></p>
        <form class="space-y-4">
            <div>
                <label class="block text-sm font-medium">Quantité souhaitée (Tonnes)</label>
                <input type="number" class="w-full border rounded-lg p-2" placeholder="Ex: 50">
            </div>
            <div>
                <label class="block text-sm font-medium">Incoterm souhaité</label>
                <select class="w-full border rounded-lg p-2">
                    <option>FOB (Abidjan/San Pedro)</option>
                    <option>CIF (Destination)</option>
                </select>
            </div>
            <button type="button" onclick="submitQuote()" class="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold">Envoyer la demande</button>
        </form>
    `;
}

function submitQuote() {
    alert("Demande envoyée avec succès ! La coopérative reviendra vers vous avec une offre.");
    closeModal();
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

function logout() {
    if(confirm("Voulez-vous vous déconnecter ?")) {
        alert("Déconnexion réussie.");
    }
}