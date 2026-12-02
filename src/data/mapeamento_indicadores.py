import pandas as pd

def _coluna(dados: pd.DataFrame, nome: str, padrao):
    if nome not in dados.columns:
        return padrao
    serie = dados[nome].astype("object")
    return serie.where(dados[nome].notna(), padrao)

def preparar_para_persistencia(
    dados: pd.DataFrame,
    fonte: str,
) -> pd.DataFrame:
    if not fonte.strip():
        raise ValueError("Informe a fonte dos indicadores.")

    return pd.DataFrame({
        "nome_indicador": _coluna(dados, "nome_indicador", "IDHM"),
        "unidade_territorial": dados["sigla"],
        "dimensao": dados["dimensao"],
        "valor": dados["valor"],
        "periodo_referencia": dados["ano"].astype(str),
        "unidade_medida": _coluna(dados, "unidade_medida", "índice"),
        "fonte": _coluna(dados, "fonte", fonte.strip()),
    })