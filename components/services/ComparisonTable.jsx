/**
 * Comparison table used for each page's "signature" explainer
 * (agents vs chatbots, SEO vs GEO vs AEO, branding vs graphic design…).
 *
 * @param {object} props
 * @param {string} props.caption - visible heading above the table
 * @param {string[]} props.columns - first column is the row header
 * @param {string[][]} props.rows
 * @param {string} [props.note] - clarifying footnote under the table
 */
const ComparisonTable = ({ caption, columns = [], rows = [], note }) => {
  if (!columns.length || !rows.length) return null;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-red">
        {caption}
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-line">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="bg-brand-ink">
              {columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={row[0]}
                className={
                  rowIndex % 2 === 0 ? "bg-white" : "bg-brand-off"
                }
              >
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th
                      key={cellIndex}
                      scope="row"
                      className="border-t border-brand-line px-5 py-4 text-sm font-semibold text-brand-ink"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={cellIndex}
                      className="border-t border-brand-line px-5 py-4 text-sm leading-relaxed text-brand-gray"
                    >
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? (
        <p className="mt-3 text-sm leading-relaxed text-brand-gray">{note}</p>
      ) : null}
    </div>
  );
};

export default ComparisonTable;
