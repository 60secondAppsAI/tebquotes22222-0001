package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseCategoryDTO {

	private Integer ownerId;

	private Integer categoryId;

	private Integer categoryStatus;
	
	private Integer nextOrPrevious;
}

