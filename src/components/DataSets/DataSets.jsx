import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";



class DataSets extends React.Component {

    state = {

    }

    componentDidMount() {

    }

    render() {

        const {t} = this.props;

        // this will need to be replaced by an API call
        const data = [{ id: 1, title: 'Domestic Abuse', summary: 'Historic cases collected by Gwent Police of domestic abuse interviews',  date: '2021', expanderDisabled: true }];
        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div><div style={{ fontWeight: 700 }}>{row.title}</div>{row.summary}</div>,
            },
            {
                name: t("date"),
                selector: 'date',
                sortable: false,
                right: true,
            },
        ];


        return (

            <div>
                <h1> {t("datasets")} </h1>

                <DataTable
                    title={t("datasets")}
                    columns={columns}
                    data={data}
                    selectableRows
                    selectableRowsComponentProps={{ inkDisabled: true }}
                />

            </div>
        )
    }
}


function mapStateToProps(state){
    return {
        datasets: state.datasets,
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DataSets));