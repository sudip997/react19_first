export const EventPropagation = () => {
    const handleGrandParent = () => {
        console.log("Grand Parent Clicked");
    };
    const handleParentClick = () => {
        console.log("Parent Clicked");
    };
    const handleChildClick = (event) => {
        console.log("event : ", event);
        event.stopPropagation();
        console.log("Child Clicked");
    };

    return (
        // <section className="main-div">		//* bubbling phase
        //     <div className="g-div" onClick={handleGrandParent}>
        //         <div className="p-div" onClick={handleParentClick}>
        //             <button className="c-div" onClick={handleChildClick}>
        //                 Child
        //             </button>
        //         </div>
        //     </div>
        // </section>
        <section className="main-div">
            {/* //* capturing phase */}
            <div className="g-div" onClickCapture={handleGrandParent}>
                <div className="p-div" onClickCapture={handleParentClick}>
                    <button className="c-div" onClickCapture={handleChildClick}>
                        Child
                    </button>
                </div>
            </div>
        </section>
    );
};
