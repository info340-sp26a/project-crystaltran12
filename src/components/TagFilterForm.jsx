
export function TagFilterForm(props) {
    const { tagFilterState, setTagFilterState, tagOptions} = props;


    const handleFilterChange = (event) => {
        const whichChange = event.target.value;
        setTagFilterState(whichChange);
    }

    const optionElems = [...tagOptions].map((tag) => {
        return <option key={tag} value={tag}>{tag}</option>
    })

    const handleClick = (event) => {
        event.preventDefault();
        applyFilter(tagFilterState);
    }

    return (
        <div className="flex-Horizontal">
            <p className="bold">Fliter Tags:</p>
            <select id="tagSelect" value={tagFilterState} onChange={handleFilterChange}>
                <option value="">Select</option>
                {optionElems}
            </select>
        </div>
    )
}