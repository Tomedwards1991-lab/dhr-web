import React, {Component} from 'react'
import {
    Modal, Button
} from "react-bootstrap";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import PropTypes from "prop-types";

class CenteredModal extends Component {

    render() {
        const {t} = this.props;
        let dialogClassName = this.props.dialogClassName ? this.props.dialogClassName : "custom-dialog"
        let id = this.props.id ? this.props.id : ""
        let idFooter = this.props.idFooter ? this.props.idFooter : ""
        let className = this.props.className ? this.props.className : ""
        let modelClassName = this.props.modelClassName ? this.props.modelClassName : ""
        let idBtnPrimary = this.props.idBtnPrimary ? this.props.idBtnPrimary : ""
        let idBtnSecondary = this.props.idBtnSecondary ? this.props.idBtnSecondary : ""
        let showFooter = this.props.dialogClassName !== "symptom-dialog-success";
        if (!this.props.show) {
            return null;
        }
        let showExtraBtn = this.props.idBtnExtra;
        let idBtnExtra = this.props.idBtnExtra ? this.props.idBtnExtra : "";
        let titleClassName = this.props.titleClassName ? this.props.titleClassName : "modal-title h4";
        let bodyClassName = this.props.bodyClassName ? this.props.bodyClassName : "";
        let headerClassName = this.props.headerClassName ? this.props.headerClassName : "";
        let primary = this.props.primary ? this.props.primary : false;
        let secondary = this.props.secondary ? this.props.secondary : false;

        return (
            <Modal className={modelClassName} scrollable={true} show={this.props.show} dialogClassName={dialogClassName}
                   onHide={this.props.onHide}>
                <Modal.Header closeButton className={headerClassName}>
                    {this.props.header}
                </Modal.Header>
                <Modal.Body className={className}>
                    <div className={bodyClassName}>
                        <Modal.Title id={id} className={titleClassName}>
                            {this.props.title}
                        </Modal.Title>
                        <h5>{this.props.body}</h5><br/>
                    </div>
                    {this.props.children}
                </Modal.Body>
                {showFooter && <Modal.Footer id={idFooter}>
                    {showExtraBtn &&
                        <Button id={idBtnExtra}
                                onClick={this.props.onConfirm}>
                            {this.props.extraBtnLabel ? this.props.extraBtnLabel : t('no_label')}
                        </Button>}
                    {!primary && <Button id={idBtnPrimary}
                                         variant={this.props.confirmBtnClass ? this.props.confirmBtnClass : "primary"}
                                         onClick={this.props.onConfirm}>
                        {this.props.confirmBtnLabel ? this.props.confirmBtnLabel : t('confirm_btn_label')}
                    </Button>}
                    {!secondary && <Button id={idBtnSecondary} variant="secondary"
                                           onClick={this.props.onCancel ? this.props.onCancel : this.props.onHide}>
                        {this.props.cancelBtnLabel ? this.props.cancelBtnLabel : t('close_btn_label')}
                    </Button>}
                </Modal.Footer>}
            </Modal>
        );
    }
}

CenteredModal.propTypes = {
    cancelBtnLabel: PropTypes.string,
    id: PropTypes.string,
    idFooter: PropTypes.string,
    dialogClassName: PropTypes.string,
    children: PropTypes.any,
    confirmBtnLabel: PropTypes.string,
    confirmBtnClass: PropTypes.string,
    onCancel: PropTypes.func,
    onHide: PropTypes.func,
}

export default connect()(withTranslation()(CenteredModal));

