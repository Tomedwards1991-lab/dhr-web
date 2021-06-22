import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";



class Organisations extends React.Component {

    state = {

    }

    componentDidMount() {

    }

    render() {

        const {t} = this.props;

        // this will need to be replaced by an API call
        const data = [{ id: 1, title: 'Cardiff University', summary: "A University located in the Wales' capital city", expanderDisabled: true }, { id: 2, title: 'USW', summary: "A University located in Newport South Wales", expanderDisabled: true }];

        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div><div style={{ fontWeight: 700 }}>{row.title}</div>{row.summary}</div>,
            }
        ];


        return (

            <div>
                <h1> {t("organisations")} </h1>

                <DataTable
                    title={t("organisations")}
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
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Organisations))