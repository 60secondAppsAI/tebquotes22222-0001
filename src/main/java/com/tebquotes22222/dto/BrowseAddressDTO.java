package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseAddressDTO {

	private Integer ownerId;

	private Integer addressId;

	private Integer addressStatus;
	
	private Integer nextOrPrevious;
}

