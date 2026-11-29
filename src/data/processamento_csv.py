from pathlib import Path
import pandas as pd

DIMENSOES = {
    "idhm_geral_uf.csv": "idhm_geral",
    "idhm_educacao_uf.csv": "educacao",
    "idhm_longevidade_uf.csv": "longevidade",
    "idhm_renda_uf.csv": "renda",
}

DIMENSOES_VALIDAS = set(DIMENSOES.values())

ALIASES_DIMENSAO = {
    "idhm_geral": "idhm_geral",
    "idhm geral": "idhm_geral",
    "geral": "idhm_geral",
    "educacao": "educacao",
    "educação": "educacao",
    "longevidade": "longevidade",
    "renda": "renda",
}

UFS_VALIDAS = {
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
    "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
}

COLUNAS_OBRIGATORIAS = {"Sigla", "Código", "Estado"}

ALIASES_EXPORTACAO = {
    "estados/uf": "sigla",
    "estado" : "sigla",
    "estados" : "sigla",
    "uf": "sigla",
    "sigla": "sigla",
    "indicador": "nome_indicador",
    "dimensao": "dimensao",
    "dimensão": "dimensao",
    "periodo": "ano",
    "período": "ano",
    "ano": "ano",
    "valor": "valor",
    "unidade": "unidade_medida",
    "fonte": "fonte",
}

COLUNAS_EXPORTACAO = {"sigla", "dimensao", "ano", "valor"}
ROTULOS_EXPORTACAO = {
    "sigla": "Estados/UF",
    "dimensao": "Dimensão",
    "ano": "Período",
    "valor": "Valor",
}

NA_VALUES = ["", "-", "...", "NA", "N/A", "null"]


def _normalizar(texto: str) -> str:
    """minúsculo e sem espaços/aspas nas pontas."""
    return str(texto).strip().strip('"').strip().lower()


def _ler_cabecalho(caminho: str | Path) -> str:
    try:
        with open(caminho, encoding="utf-8-sig") as arquivo:
            return arquivo.readline()
    except UnicodeDecodeError as erro:
        raise ValueError("O arquivo deve estar codificado em UTF-8.") from erro


def _eh_exportacao(cabecalho: str) -> bool:
    """True se o cabeçalho tem Dimensão, Período/Ano e Valor (formato longo)."""
    colunas = {ALIASES_EXPORTACAO.get(_normalizar(c)) for c in cabecalho.split(";")}
    return {"dimensao", "ano", "valor"} <= colunas


def _ler_tabela(caminho: str | Path, skiprows: int = 0) -> pd.DataFrame:
    """Lê um CSV separado por ponto e vírgula com tratamento padrão de erros."""
    try:
        df = pd.read_csv(
            caminho,
            sep=";",
            encoding="utf-8-sig",
            skiprows=skiprows,
            dtype="string",
            na_values=NA_VALUES,
            keep_default_na=True,
            on_bad_lines="error",
        )
    except UnicodeDecodeError as erro:
        raise ValueError("O arquivo deve estar codificado em UTF-8.") from erro
    except pd.errors.ParserError as erro:
        raise ValueError(
            "Há linhas com mais valores do que colunas no cabeçalho (linha de títulos das colunas)"
        ) from erro
    except pd.errors.EmptyDataError as erro:
        raise ValueError("O arquivo está vazio ou só contém a linha de título.") from erro

    for coluna in df.columns:
        if coluna.startswith("Unnamed:") and df[coluna].isna().all():
            df = df.drop(columns=coluna)

    return df


def _converter_valor(serie: pd.Series) -> pd.Series:
    valores = serie.str.strip().str.replace(",", ".", regex=False)
    numeros = pd.to_numeric(valores, errors="coerce").astype("float64")
    # IDHM fora do intervalo esperado também é inválido.
    numeros[~numeros.between(0, 1)] = float("nan")
    return numeros


def ler_csv(caminho: str | Path) -> pd.DataFrame:
    """Lê o formato dos CSVs de entrada do projeto (IPEA)."""
    df = _ler_tabela(caminho, skiprows=1)

    faltantes = COLUNAS_OBRIGATORIAS - set(df.columns)
    if faltantes:
        raise ValueError(
            f"Colunas obrigatórias ausentes: {', '.join(sorted(faltantes))}"
        )

    return df


def _tratar_exportacao(caminho: Path) -> pd.DataFrame:
    """Trata o CSV no formato longo gerado pela exportação do site."""
    df = _ler_tabela(caminho, skiprows=0).dropna(how="all")

    df.columns = [_normalizar(c) for c in df.columns]
    df = df.rename(columns=ALIASES_EXPORTACAO)

    faltantes = COLUNAS_EXPORTACAO - set(df.columns)
    if faltantes:
        nomes = sorted(ROTULOS_EXPORTACAO[c] for c in faltantes)
        raise ValueError(f"Colunas obrigatórias ausentes: {', '.join(nomes)}")

    if df.empty:
        raise ValueError("O arquivo está vazio ou só contém a linha de título.")

    # UF
    sigla = df["sigla"].str.strip().str.upper()
    invalidas = sorted(set(sigla.dropna()) - UFS_VALIDAS)
    if sigla.isna().any() or invalidas:
        raise ValueError(
            "Sigla de UF ausente ou inválida"
            + (f": {', '.join(invalidas)}." if invalidas else ".")
        )

    dimensao = df["dimensao"].map(
        lambda d: ALIASES_DIMENSAO.get(_normalizar(d), _normalizar(d)) if pd.notna(d) else d
    )
    invalidas = sorted(set(dimensao.dropna()) - DIMENSOES_VALIDAS)
    if dimensao.isna().any() or invalidas:
        raise ValueError(
            "Dimensão ausente ou inválida"
            + (f": {', '.join(invalidas)}." if invalidas else ".")
            + f" Use: {', '.join(sorted(DIMENSOES_VALIDAS))}."
        )

    # Ano
    anos = pd.to_numeric(df["ano"], errors="coerce")
    if (anos.isna() | (anos % 1 != 0) | ~anos.between(1000, 9999)).any():
        raise ValueError("Período ausente ou inválido (use o ano com 4 dígitos).")

    resultado = pd.DataFrame({
        "sigla": sigla,
        "ano": anos.astype("int64"),
        "dimensao": dimensao,
        "valor": _converter_valor(df["valor"]),
        "nome_indicador": df["nome_indicador"].str.strip().replace("", pd.NA).fillna("IDHM") if "nome_indicador" in df else "IDHM" ,
        "unidade_medida": ( df["unidade_medida"].str.strip().replace("", pd.NA).fillna("índice") if "unidade_medida" in df else "índice" ),
        "fonte": ( df["fonte"].str.strip().replace("", pd.NA) if "fonte" in df else pd.NA ),
    })

    return resultado.drop_duplicates(
        subset=["sigla", "dimensao", "ano"], keep="last"
    ).reset_index(drop=True)


def tratar_csv(caminho: str | Path) -> pd.DataFrame:
    """Transforma os dados do CSV (formato IPEA ou exportado) em registros padronizados."""
    caminho = Path(caminho)

    if _eh_exportacao(_ler_cabecalho(caminho)):
        return _tratar_exportacao(caminho)

    if caminho.name.lower() not in DIMENSOES:
        raise ValueError(f"Arquivo sem dimensão definida: {caminho.name}")

    df = ler_csv(caminho)
    anos = [coluna for coluna in df.columns if len(coluna) == 4 and coluna.isdigit()]

    if not anos:
        raise ValueError("O CSV deve conter pelo menos uma coluna de ano.")

    df = df.rename(columns={
        "Sigla": "sigla",
        "Código": "codigo_uf",
        "Estado": "estado",
    })

    df["sigla"] = df["sigla"].str.strip().str.upper()
    df["estado"] = df["estado"].str.strip().str.title()

    codigos = pd.to_numeric(df["codigo_uf"], errors="coerce")
    if (codigos.isna() | (codigos % 1 != 0)).any():
        raise ValueError("Código da UF ausente ou inválido.")
    df["codigo_uf"] = codigos.astype("int64")

    if (
        df["sigla"].isna().any()
        or df["estado"].isna().any()
        or df["sigla"].eq("").any()
        or df["estado"].eq("").any()
    ):
        raise ValueError("Sigla e estado não podem estar vazios.")

    resultado = df.melt(
        id_vars=["codigo_uf", "sigla", "estado"],
        value_vars=anos,
        var_name="ano",
        value_name="valor",
    )

    resultado["ano"] = resultado["ano"].astype("int64")
    resultado["dimensao"] = DIMENSOES[caminho.name.lower()]
    resultado["valor"] = _converter_valor(resultado["valor"])

    return resultado[
        ["codigo_uf", "sigla", "estado", "ano", "dimensao", "valor"]
    ]