package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseShipmentDTO {

	private Integer ownerId;

	private Integer shipmentId;

	private Integer shipmentStatus;
	
	private Integer nextOrPrevious;
}

