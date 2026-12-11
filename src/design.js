import source from './content.json'

export const copy = (id) => source.text[id]?.trim() ?? ''
export const asset = (name) => {
  const info = source.art[name]
  return info && {
    src: `${import.meta.env.BASE_URL}art/${name}.${info[2] ?? 'svg'}`,
    width: info[0],
    height: info[1],
  }
}
export const paymentRows = source.paymentRows
export const platforms = source.tabs.map((id, i) => ({
  id,
  label: copy([9726, 9729, 9732, 9735, 9738, 9741, 9745, 9748, 9751, 9754, 9757, 9763, 9768][i]),
}))
