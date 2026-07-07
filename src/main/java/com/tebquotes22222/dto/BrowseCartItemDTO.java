package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseCartItemDTO {

	private Integer ownerId;

	private Integer cartItemId;

	private Integer cartItemStatus;
	
	private Integer nextOrPrevious;
}

