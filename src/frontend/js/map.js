import { buscarIndicadores } from "./api_client.js";

const COR_SEM_DADOS = '#011f83';
const DIMENSAO_COR = "idhm_geral";

//tabela de cores a ser usada
const FAIXAS_IDHM = [
    { min: 0.800, cor: "#95150e", rotulo: "Muito alto (≥ 0,800)" },
    { min: 0.700, cor: "#7e570e", rotulo: "Alto (0,700 - 0,799)" },
    { min: 0.600, cor: "#c1b01d", rotulo: "Médio (0,600 - 0,699)" },
    { min: 0.500, cor: "#16d857", rotulo: "Baixo (0,500 - 0,599)" },
    { min: 0,     cor: "#edf8b1", rotulo: "Muito baixo (< 0,500)" },
];

function corPorIdh(valor) {
    if (typeof valor !== "number") return COR_SEM_DADOS;
    const faixa = FAIXAS_IDHM.find(f => valor >= f.min);
    return faixa ? faixa.cor : COR_SEM_DADOS;
}

function obterValorIdhParaAno(listaIndicadores,  ano, dimensao){
    if(!listaIndicadores){
        return null;
    }
    const ind = listaIndicadores.find(i=>
    // esse dimensão cor é só pra falar que a dimensão observada é idhm_geral, e não outra dimensão que não está no foco.
    // a galera do filtros vai poder filtrar isso aqui.
    String(i.periodo_referencia) === String(ano) && i.dimensao === dimensao
    );
    return ind ? ind.valor : null;
}

function formatarValor(valor) {
    return typeof valor === "number" ? valor.toFixed(3).replace(".", ",") : "N/D";
}


//Inicializador do mapa
export function inicializarMapa(idContainer, { aoCarregarDadosIniciais, aoClicarEstado } = {}) {
    const isMobile = window.innerWidth < 768;
    const CENTRO_INICIAL = [-14,-54];
    const zoomInicial = isMobile ? 3 : 4;
    const zoomMin = isMobile ? 3 : 4;

const isTouch = window.matchMedia("(pointer: coarse)").matches;

    const mapa = L.map(idContainer, {
        dragging: !isTouch,   // toque com 1 dedo rola a página em vez de arrastar o mapa no mobile
    }).setView([-14,-54],zoomInicial);

    mapa.setMaxBounds([[-45,-90],[15,-25]]);
    mapa.setMinZoom(zoomMin);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 6 ,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapa);


    let indicadoresporUf = {};
    let anosDisponiveis = [];
    let anoSelecionado = null;
    let camadaEstados = null;
    let dimensaoAtiva = DIMENSAO_COR;
    let selectAnoMapa = null;
    
    // função para retonar indicadores do estado da mesma uf do que foi passado
    function indicadoresDoEstado(feature){
        return indicadoresporUf[feature.properties.sigla] || [];
    }

    //pra dar zoom no estado ao escolher ele
    function focarEstado(estadoUF){
        if(!camadaEstados) return;
        if(estadoUF){
            const camada = camadaEstados.getLayers().find(
                layer => layer.feature.properties.sigla === estadoUF
            );
            if(camada){
                mapa.fitBounds(camada.getBounds(), {
                    padding: [30, 30],
                    maxZoom: 6 // Respeita o maxZoom do tileLayer
                });
                return;
            }
        }
        mapa.setView(CENTRO_INICIAL,zoomInicial);
    }

    function atualizarIndicadores(lista, dimensao, estadoUF){
        indicadoresporUf = {};
        
    
        const indicadores = Array.isArray(lista) ? lista : [];
        // array dos dados, para cada dado eu pego a uf e crio um vetor dela no meu vetor de dados pra cada uf.
        // ai toda vez que aparece um dado de uma uf conhecida eu coloco nesse vetor.
        indicadores.forEach(item => {
            const uf = item.unidade_territorial;
            if (!uf) return;
            if (!indicadoresporUf[uf]) {
                indicadoresporUf[uf] = [];
            }
            indicadoresporUf[uf].push(item);
        });

        dimensaoAtiva = dimensao || DIMENSAO_COR;

        anosDisponiveis = [...new Set(indicadores.map(i => String(i.periodo_referencia)))].sort();
        anoSelecionado = anosDisponiveis[anosDisponiveis.length - 1] || null;

        const selectAnoMapa = document.getElementById("seletor-ano");
        if (selectAnoMapa){
            selectAnoMapa.innerHTML = [...anosDisponiveis]
                .reverse()
                .map(a => `<option value="${a}" ${a === anoSelecionado ? 'selected' : ''}>${a}</option>`)
                .join('');
        }

        if (camadaEstados){
            camadaEstados.setStyle(estiloEstado);

            if (estadoUF){
                const camada = camadaEstados.getLayers().find(
                camada => camada.feature.properties.sigla === estadoUF
                );

                estadoSelecionado = camada?.feature ?? null;
            }
            else{
                estadoSelecionado = null;
            }
            focarEstado(estadoUF);
        }

        if (infoEstado._div){
            infoEstado.update();
        }
    }
    
    //escolhe a cor e preenche os estados com base no ano selecionado e idhm_geral
    function estiloEstado(feature){
        const valor = obterValorIdhParaAno(indicadoresDoEstado(feature), anoSelecionado, dimensaoAtiva);
        return {
            color: '#000000',    
            weight: 2,            
            fillColor: corPorIdh(valor),    
            fillOpacity: 0.6  
        };
    }

    //monta popup ao clicar, procura o ano especifico.E vai mostrando as informações, 1° nome e ano. Ai depois passa por cada dimensão do ano e imprime o valor
    function montarPopup(feature) {
    const doAno = indicadoresDoEstado(feature).filter(
        ind => String(ind.periodo_referencia) === String(anoSelecionado)
    );

    let html = `<div class="popup-card">`;
    html += `
            <div class="popup-header">
                <h2>${feature.properties.name} (${anoSelecionado ?? "—"})</h2>
                <button type="button" class="popup-fechar" aria-label="Fechar detalhes">&times;</button>
            </div>`;
    if (doAno.length > 0) {
        html += `<div class="popup-body">`;
        doAno.forEach(ind => {
            html += `<div class="popup-row"><span>${ind.dimensao}</span><span class="popup-val">${ind.valor ?? 'N/D'}</span></div>`;
        });
        html += `</div>`;
        const fontes = [...new Set(doAno.map(ind => ind.fonte).filter(Boolean))];
        if(fontes.length>0){
            html += `<p class="popup-fonte">Fonte: ${fontes.join(", ")}</p>`;
        }
    } else {
        html += `<p class="popup-vazio">Sem dados disponíveis para este estado neste ano.</p>`;
    }
    return html + `</div>`;
}

    //fecha o popup, troca o ano selecionado e chama o troca style com a nova informação de ano (essa variavel está acima, logo não precisa
    //passar por nenhuma função dentro desse function)
    function aplicarAno(ano) {
        anoSelecionado = ano;
        infoEstado.update();
        camadaEstados.setStyle(estiloEstado);
    }

    // Cria no canto um select do html que pode escolher o ano
    const seletorAno = L.control({position: 'topright'});
    seletorAno.onAdd = function(){
        const div = L.DomUtil.create('div','info-legenda');
        const opcoes = [...anosDisponiveis].reverse() //pra adcionar o mais novo primeiro
            .map(a => `<option value="${a}" ${a === anoSelecionado ? 'selected' : ''}> ${a}</option>`).join('');
            div.innerHTML= `
            <label for="seletor-ano"><strong>Ano:</strong></label>
            <select id="seletor-ano"> ${opcoes} </select>
            `;
            //clicar nao vai mexer no mapa
            L.DomEvent.disableClickPropagation(div); 
        div.querySelector('select').addEventListener('change',e=>aplicarAno(e.target.value));
        return div;
    };

    // Painel fixo com os dados do estado clicado (no lugar do popup, para não cobrir o mapa)
    let estadoSelecionado = null;
    const infoEstado = L.control({ position: 'topright' });
    infoEstado.onAdd = function () {
        this._div = L.DomUtil.create('div', 'info-legenda info-estado');
        L.DomEvent.disableClickPropagation(this._div);
        this.update();
        return this._div;
    };
    infoEstado.update = function () {
        if (!estadoSelecionado) {
            this._div.classList.remove('is-aberto');
            this._div.innerHTML = '<h2>Estado</h2><p class="popup-vazio">Clique em um estado para ver os dados.</p>';
            return;
        }
        this._div.classList.add('is-aberto');
        this._div.innerHTML = montarPopup(estadoSelecionado);
        this._div.querySelector('.popup-fechar')?.addEventListener('click', () => {
            estadoSelecionado = null;
            this.update();
        });
    };

    Promise.all([
        buscarIndicadores().catch(erro => {
            console.warn("Brasil Hub - Não foi possível carregar os indicadores", erro);
            return [];
        }),
    //Chama o geojson que contem as informações de cada ponto do estado
    //tem uma função de criar poligono com pontos no leaflet, ai tem uma função especifica do geojson;
    fetch('assets/geojson/brazil-states.geojson').then(response => response.json()),
    ])
    .then(([dados, geojson]) => {
        atualizarIndicadores(dados);
        aoCarregarDadosIniciais?.(dados);
        
        //declara o desenho dos estados com base nas informações, tmb binda no final o montar popup que mostra informações ao clicar
        camadaEstados = L.geoJSON(geojson, {
            style: estiloEstado,
            onEachFeature: function (feature, layer) {
                if (!feature.properties.name) return;
                //Aparecer os nomes do estado, não permanente pra não ficar feio. Só ao passar o mouse por cima
                layer.bindTooltip(feature.properties.name, { permanent: false, direction: "center", className: "rotulo-estado" });
                //popup montado ao clicar, com o ano atual
                layer.on('click', () => {
                estadoSelecionado = feature;
                infoEstado.update();
                aoClicarEstado?.(feature.properties.sigla, anoSelecionado);
                });
            }
        }).addTo(mapa);

        infoEstado.addTo(mapa);
        if (anosDisponiveis.length > 0) {
            seletorAno.addTo(mapa);
        }
    })
    .catch(error => console.error('Erro ao carregar o GeoJSON:', error));


    // Legenda fora do div do mapa
    function renderLegendaExterna(ContainerID){
        const divLegenda = document.getElementById(ContainerID);
        if (!divLegenda) return;

        const itens = [...FAIXAS_IDHM, { cor: COR_SEM_DADOS, rotulo: "Sem dados" }]
            .map(f => `
                <div class="legenda-item" style="display: flex; align-items: center; gap: 8px;">
                    <span class="cor-amostra" style="background:${f.cor}; opacity:0.7; width: 20px; height: 20px; display: inline-block; border: 1px solid #333; border-radius: 3px;"></span>
                    <span>${f.rotulo}</span>
                </div>`)
            .join('');
        divLegenda.innerHTML = `
            <h4 style="margin-bottom: 10px; font-family: sans-serif;">IDHM</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 15px;">
                ${itens}
            </div>
        `;
    }
    renderLegendaExterna('legenda-externa-mapa');

    return {mapa, atualizarIndicadores};
}
