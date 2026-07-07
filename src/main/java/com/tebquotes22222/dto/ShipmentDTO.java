package com.tebquotes22222.dto;

import java.util.List;
import java.util.Date;
import java.sql.Timestamp;
import java.time.Year;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class ShipmentDTO {

	private Integer shipmentId;

	private Date shipmentDate;

	private String carrier;

	private String trackingNumber;






}
