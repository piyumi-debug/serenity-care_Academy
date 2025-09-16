package com.stylesphere.dto;

import lombok.Data;

@Data
public class OrderDTO {
    private String patientName;
    private String guardianName;
    private String email;
    private String phone;
    private String address;
    private String postalCode;
    private String deliveryNotes;
    private String deliveryDate;
}